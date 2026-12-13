import 'dotenv/config';
import assert from 'node:assert/strict';
import app from '../app.js';
import { supabaseAdmin } from '../config/supabase.js';

async function runSixModuleAcceptanceSuite() {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const ts = Date.now();

  const tempTokens = [];
  let tempClubId = null;

  try {
    console.log('=== ClubHub 6-Module E2E Acceptance & KVKK Audit (AC1, AC6, AC7) ===\n');

    // ------------------------------------------------------------------
    // MODULE 1: Auth, KVKK Consent, Data Minimization (US-101, US-102)
    // ------------------------------------------------------------------
    const kvkkRes = await fetch(`${base}/api/auth/kvkk-notice`);
    const kvkkJson = await kvkkRes.json();
    assert.equal(kvkkRes.status, 200);
    assert.ok(kvkkJson.hostingRegion.includes('eu-central-1'), 'KVKK notice must state EU region');
    console.log('  [PASS] US-101a / AC7: KVKK disclosure & EU region verified');

    const noConsentRes = await fetch(`${base}/api/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: 'No Consent User',
        email: `noconsent.${ts}@example.com`,
        password: 'Password123!',
        kvkk_consent: false,
      }),
    });
    assert.equal(noConsentRes.status, 400, 'Signup without KVKK consent must be blocked');
    console.log('  [PASS] US-101b / AC7: Signup without explicit KVKK consent blocked (400)');

    // Create Staff, Board, and Turkish-named Student accounts
    const signup = async (full_name, tag) => {
      const email = `qa.${tag}.${ts}@example.com`;
      const res = await fetch(`${base}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name, email, password: 'Password123!', kvkk_consent: true }),
      });
      const data = await res.json();
      assert.equal(res.status, 201, `Signup failed for ${tag}: ${JSON.stringify(data)}`);
      assert.equal(data.user.kvkk_consent, true);
      assert.ok(data.user.kvkk_consent_at, 'kvkk_consent_at timestamp must be stored');
      assert.equal(data.user.role, 'student', 'Public signup must default to student role');
      tempTokens.push({ id: data.user.id, token: data.session.access_token, email });
      return { id: data.user.id, token: data.session.access_token, email };
    };

    const staff = await signup('SKS Personel Test', 'staff');
    const board = await signup('Kulüp Yöneticisi Test', 'board');
    const student = await signup('Çağrı İğneci Şükrü Öz', 'student');

    // Verify login endpoint (US-102)
    const loginRes = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: student.email, password: 'Password123!' }),
    });
    assert.equal(loginRes.status, 200);
    console.log('  [PASS] US-101c & US-102: Signup with KVKK timestamp + Login verified');

    // Promote staff account in DB (initial university staff bootstrap)
    await supabaseAdmin.from('users').update({ role: 'staff' }).eq('id', staff.id);

    // ------------------------------------------------------------------
    // MODULE 2: Club Management & Staff Board Assignment (US-201..203)
    // ------------------------------------------------------------------
    const createClubRes = await fetch(`${base}/api/clubs`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${staff.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `QA Doğrulama Kulübü ${ts}`,
        description: 'Kabul testleri için oluşturulan geçici test kulübü.',
        activity_areas: ['Yazılım', 'Test', 'Topluluk'],
      }),
    });
    const createClubJson = await createClubRes.json();
    assert.equal(createClubRes.status, 201);
    tempClubId = createClubJson.club.id;
    console.log('  [PASS] US-202: Staff created club profile');

    const assignRes = await fetch(`${base}/api/clubs/${tempClubId}/board-members`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${staff.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: board.id }),
    });
    assert.equal(assignRes.status, 200);
    console.log('  [PASS] US-203: Staff assigned board member to club');

    const dirRes = await fetch(`${base}/api/clubs`, {
      headers: { Authorization: `Bearer ${student.token}` },
    });
    const dirJson = await dirRes.json();
    assert.equal(dirRes.status, 200);
    assert.ok(dirJson.clubs.some((c) => c.id === tempClubId), 'Student must see active club');
    console.log('  [PASS] US-201: Student browsed club directory');

    // ------------------------------------------------------------------
    // MODULE 3: Club Membership Workflow (US-301..303)
    // ------------------------------------------------------------------
    const applyRes = await fetch(`${base}/api/memberships/apply`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ club_id: tempClubId }),
    });
    const applyJson = await applyRes.json();
    assert.equal(applyRes.status, 201);
    const membershipId = applyJson.membership.id;

    const dupApplyRes = await fetch(`${base}/api/memberships/apply`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ club_id: tempClubId }),
    });
    assert.equal(dupApplyRes.status, 409, 'Duplicate membership application must return 409');
    console.log('  [PASS] US-301: Student applied & duplicate guard blocked second attempt');

    const approveRes = await fetch(`${base}/api/memberships/${membershipId}/review`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${board.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ decision: 'approve' }),
    });
    const approveJson = await approveRes.json();
    assert.equal(approveRes.status, 200);
    assert.equal(approveJson.membership.status, 'active');
    assert.ok(approveJson.membership.joined_at);
    console.log('  [PASS] US-302 & US-303: Board approved application & join date auto-recorded');

    // ------------------------------------------------------------------
    // MODULE 4: Survey Engine & Single-Response Lock (US-401..403)
    // ------------------------------------------------------------------
    const createSurveyRes = await fetch(`${base}/api/surveys`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${board.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `QA Anket ${ts}`,
        description: '3 soru tipli anonim kabul testi anketi',
        is_anonymous: true,
        publish_now: true,
        questions: [
          { id: 'q1', type: 'mcq', prompt: 'En iyi gün?', options: ['Çarşamba', 'Cuma'], required: true },
          { id: 'q2', type: 'rating', prompt: 'Puanınız', min: 1, max: 5, required: true },
          { id: 'q3', type: 'short_text', prompt: 'Öneriniz', required: false },
        ],
      }),
    });
    const createSurveyJson = await createSurveyRes.json();
    assert.equal(createSurveyRes.status, 201);
    const surveyId = createSurveyJson.survey.id;
    console.log('  [PASS] US-401: Board created & published 3-type anonymous survey');

    const activeSurveysRes = await fetch(`${base}/api/surveys/active`, {
      headers: { Authorization: `Bearer ${student.token}` },
    });
    const activeSurveysJson = await activeSurveysRes.json();
    const foundSurvey = activeSurveysJson.surveys.find((s) => s.id === surveyId);
    assert.ok(foundSurvey && foundSurvey.is_anonymous === true && foundSurvey.already_submitted === false);

    const submitSurveyRes = await fetch(`${base}/api/surveys/${surveyId}/responses`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        answers: { q1: 'Çarşamba', q2: 5, q3: 'Çok verimliydi, teşekkürler!' },
      }),
    });
    assert.equal(submitSurveyRes.status, 201);

    const dupSurveyRes = await fetch(`${base}/api/surveys/${surveyId}/responses`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: { q1: 'Cuma', q2: 4, q3: 'Tekrar' } }),
    });
    assert.equal(dupSurveyRes.status, 409, 'Second response to same survey must be blocked');
    console.log('  [PASS] US-402: Student answered once & second submission blocked (409)');

    const summaryRes = await fetch(`${base}/api/surveys/${surveyId}/summary`, {
      headers: { Authorization: `Bearer ${board.token}` },
    });
    const summaryJson = await summaryRes.json();
    assert.equal(summaryRes.status, 200);
    assert.equal(summaryJson.total_responses, 1);
    assert.equal(summaryJson.questions[1].average, 5);
    assert.equal(
      summaryJson.questions[2].text_responses[0].respondent,
      undefined,
      'Anonymous survey summary must never expose respondent identity'
    );
    console.log('  [PASS] US-403: Survey summary accurate & KVKK anonymity preserved');

    // ------------------------------------------------------------------
    // MODULE 5: Events, 1-Click Register/Cancel & Attendance (US-501..503)
    // ------------------------------------------------------------------
    const createEventRes = await fetch(`${base}/api/events`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${board.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `QA Atölye ${ts}`,
        event_date: '2026-12-22',
        event_time: '14:30',
        location: 'B Blok Lab 204',
        description: 'Uygulamalı geliştirme oturumu',
      }),
    });
    const createEventJson = await createEventRes.json();
    assert.equal(createEventRes.status, 201);
    const eventId = createEventJson.event.id;
    console.log('  [PASS] US-501: Board created event directly (no approval workflow)');

    const regRes = await fetch(`${base}/api/events/${eventId}/register`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}` },
    });
    const regJson = await regRes.json();
    assert.equal(regRes.status, 201);
    assert.equal(regJson.registered_count, 1);
    const registrationId = regJson.registration.id;

    // Cancel and verify live count drops to 0, then re-register back to 1
    const cancelRes = await fetch(`${base}/api/events/${eventId}/register`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${student.token}` },
    });
    const cancelJson = await cancelRes.json();
    assert.equal(cancelRes.status, 200);
    assert.equal(cancelJson.registered_count, 0);

    const reRegRes = await fetch(`${base}/api/events/${eventId}/register`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${student.token}` },
    });
    const reRegJson = await reRegRes.json();
    assert.equal(reRegRes.status, 201);
    assert.equal(reRegJson.registered_count, 1);
    console.log('  [PASS] US-502: 1-click register, cancel, live count & re-register verified');

    const attSaveRes = await fetch(`${base}/api/events/${eventId}/attendance`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${board.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ entries: [{ registration_id: registrationId, attended: true }] }),
    });
    const attSaveJson = await attSaveRes.json();
    assert.equal(attSaveRes.status, 200);
    assert.equal(attSaveJson.summary.attended_count, 1);
    console.log('  [PASS] US-503: Board attendance checklist marking verified');

    // ------------------------------------------------------------------
    // MODULE 6: Live Summary Reports & UTF-8 BOM Excel CSV (US-601..602)
    // ------------------------------------------------------------------
    const reportRes = await fetch(`${base}/api/reports/summary`, {
      headers: { Authorization: `Bearer ${board.token}` },
    });
    const reportJson = await reportRes.json();
    assert.equal(reportRes.status, 200);
    assert.equal(reportJson.kpis.active_members, 1);
    assert.equal(reportJson.kpis.total_events, 1);
    assert.equal(reportJson.kpis.average_attendance_rate, 100);
    assert.equal(reportJson.kpis.total_survey_responses, 1);
    console.log('  [PASS] US-601: Live board summary report aggregates verified');

    const csvRes = await fetch(`${base}/api/reports/members/csv`, {
      headers: { Authorization: `Bearer ${board.token}` },
    });
    assert.equal(csvRes.status, 200);
    const csvBytes = Buffer.from(await csvRes.arrayBuffer());
    assert.equal(csvBytes.subarray(0, 3).toString('hex'), 'efbbbf', 'CSV must start with UTF-8 BOM');
    const csvText = csvBytes.toString('utf8');
    assert.ok(csvText.includes('Çağrı İğneci Şükrü Öz'), 'Turkish student name must be intact in CSV');
    assert.ok(csvText.includes(`QA Doğrulama Kulübü ${ts}`), 'Turkish club name must be intact in CSV');
    console.log('  [PASS] US-602: UTF-8 BOM (EF BB BF) & Turkish Excel CSV verified');

    // ------------------------------------------------------------------
    // KVKK SELF-SERVICE ERASURE AUDIT (US-104 / AC7)
    // ------------------------------------------------------------------
    const delStudentRes = await fetch(`${base}/api/auth/account`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${student.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ confirm: 'DELETE' }),
    });
    assert.equal(delStudentRes.status, 200);

    const { data: leftoverUser } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('id', student.id)
      .maybeSingle();
    assert.equal(leftoverUser, null, 'public.users row must be completely erased');

    const { data: leftoverMem } = await supabaseAdmin
      .from('memberships')
      .select('id')
      .eq('user_id', student.id);
    assert.equal((leftoverMem || []).length, 0, 'Student memberships must be erased');

    const postDelLogin = await fetch(`${base}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: student.email, password: 'Password123!' }),
    });
    assert.equal(postDelLogin.status, 401, 'Deleted student must not be able to log in');
    console.log('  [PASS] US-104 / AC7: Self-service KVKK erasure & cascading cleanup verified');

    console.log('\nALL 6 MODULES (US-101..US-602) & KVKK AUDIT PASSED 100% (AC1 & AC7 VERIFIED).');
  } finally {
    // Cleanup temporary board, staff, and test club
    if (tempClubId) {
      await supabaseAdmin.from('clubs').delete().eq('id', tempClubId);
    }
    for (const u of tempTokens) {
      await fetch(`${base}/api/auth/account`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${u.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirm: 'DELETE' }),
      }).catch(() => {});
    }
    server.close();
  }
}

runSixModuleAcceptanceSuite().catch((err) => {
  console.error('6-Module Acceptance Suite FAILED:', err);
  process.exit(1);
});
