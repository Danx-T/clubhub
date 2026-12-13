import 'dotenv/config';
import assert from 'node:assert/strict';
import app from '../app.js';
import { supabaseAdmin } from '../config/supabase.js';

async function signupTempUser(base, label, ts) {
  const email = `rbac.${label}.${ts}@example.com`;
  const res = await fetch(`${base}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name: `RBAC ${label}`,
      email,
      password: 'Password123!',
      kvkk_consent: true,
    }),
  });
  const data = await res.json();
  assert.equal(res.status, 201, `Temp signup failed for ${label}: ${JSON.stringify(data)}`);
  return { id: data.user.id, token: data.session.access_token, email };
}

async function runRbacSecuritySuite() {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const ts = Date.now();
  const createdUsers = [];
  let clubBEventId = null;
  let clubBSurveyId = null;

  try {
    const { data: clubs } = await supabaseAdmin
      .from('clubs')
      .select('id, name')
      .eq('is_active', true)
      .limit(2);

    assert.ok(clubs && clubs.length >= 2, 'Need at least 2 seeded active clubs for cross-club tests');
    const [clubA, clubB] = clubs;

    // Provision 4 temporary actors: student, boardA (Club A), boardB (Club B), staff
    const student = await signupTempUser(base, 'student', ts);
    const boardA = await signupTempUser(base, 'boardA', ts);
    const boardB = await signupTempUser(base, 'boardB', ts);
    const staff = await signupTempUser(base, 'staff', ts);
    createdUsers.push(student, boardA, boardB, staff);

    await supabaseAdmin
      .from('users')
      .update({ role: 'board_member', board_club_id: clubA.id })
      .eq('id', boardA.id);
    await supabaseAdmin
      .from('users')
      .update({ role: 'board_member', board_club_id: clubB.id })
      .eq('id', boardB.id);
    await supabaseAdmin.from('users').update({ role: 'staff', board_club_id: null }).eq('id', staff.id);

    // Seed 1 event & 1 survey in Club B so Board A's cross-club isolation can be tested live
    const evBRes = await fetch(`${base}/api/events`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${boardB.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `RBAC ClubB Event ${ts}`,
        event_date: '2026-12-20',
        event_time: '15:00',
        location: 'Room 101',
      }),
    });
    const evBJson = await evBRes.json();
    assert.equal(evBRes.status, 201);
    clubBEventId = evBJson.event.id;

    const svBRes = await fetch(`${base}/api/surveys`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${boardB.token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: `RBAC ClubB Survey ${ts}`,
        is_anonymous: true,
        publish_now: true,
        questions: [{ id: 'q1', type: 'rating', prompt: 'Quality?', min: 1, max: 5 }],
      }),
    });
    const svBJson = await svBRes.json();
    assert.equal(svBRes.status, 201);
    clubBSurveyId = svBJson.survey.id;

    const checks = [
      // 1. Unauthenticated requests -> 401
      ['Unauth -> GET /api/clubs', 'GET', '/api/clubs', null, null, 401],
      ['Unauth -> GET /api/reports/overview', 'GET', '/api/reports/overview', null, null, 401],

      // 2. Student negative RBAC matrix (AC5 / R-06) -> all board & staff routes must return 403
      ['Student -> POST /api/clubs (staff only)', 'POST', '/api/clubs', student.token, { name: 'Hack Club', description: 'Unauthorized' }, 403],
      ['Student -> GET /api/clubs/staff/users', 'GET', '/api/clubs/staff/users', student.token, null, 403],
      ['Student -> GET /api/memberships/club/:clubA', 'GET', `/api/memberships/club/${clubA.id}`, student.token, null, 403],
      ['Student -> POST /api/surveys (board only)', 'POST', '/api/surveys', student.token, { title: 'Hack', questions: [{ type: 'short_text', prompt: 'Hi' }] }, 403],
      ['Student -> GET /api/surveys/:clubB/summary', 'GET', `/api/surveys/${clubBSurveyId}/summary`, student.token, null, 403],
      ['Student -> POST /api/events (board only)', 'POST', '/api/events', student.token, { title: 'Hack', event_date: '2026-12-20', event_time: '12:00', location: 'X' }, 403],
      ['Student -> GET /api/reports/summary', 'GET', '/api/reports/summary', student.token, null, 403],
      ['Student -> GET /api/reports/overview', 'GET', '/api/reports/overview', student.token, null, 403],
      ['Student -> GET /api/reports/members/csv', 'GET', '/api/reports/members/csv', student.token, null, 403],

      // 3. Board A negative RBAC & cross-club isolation -> 403 on staff routes AND Club B resources
      ['Board A -> POST /api/clubs (staff only)', 'POST', '/api/clubs', boardA.token, { name: 'Board Hack', description: 'Unauthorized' }, 403],
      ['Board A -> GET /api/reports/overview (staff only)', 'GET', '/api/reports/overview', boardA.token, null, 403],
      ['Board A -> GET Club B memberships (isolation)', 'GET', `/api/memberships/club/${clubB.id}`, boardA.token, null, 403],
      ['Board A -> GET Club B survey summary (isolation)', 'GET', `/api/surveys/${clubBSurveyId}/summary`, boardA.token, null, 403],
      ['Board A -> PATCH Club B event (isolation)', 'PATCH', `/api/events/${clubBEventId}`, boardA.token, { title: 'Hijacked' }, 403],
      ['Board A -> GET Club B attendance (isolation)', 'GET', `/api/events/${clubBEventId}/attendance`, boardA.token, null, 403],
      ['Board A -> GET Club B summary report (isolation)', 'GET', `/api/reports/summary?clubId=${clubB.id}`, boardA.token, null, 403],
      ['Board A -> GET Club B CSV export (isolation)', 'GET', `/api/reports/members/csv?clubId=${clubB.id}`, boardA.token, null, 403],

      // 4. Positive & boundary checks for Staff
      ['Staff -> GET /api/reports/overview (allowed)', 'GET', '/api/reports/overview', staff.token, null, 200],
      ['Staff -> GET Club B summary report (allowed)', 'GET', `/api/reports/summary?clubId=${clubB.id}`, staff.token, null, 200],
      ['Staff -> POST /api/surveys (board-only mutation)', 'POST', '/api/surveys', staff.token, { title: 'Staff Survey', questions: [{ type: 'short_text', prompt: 'Test' }] }, 403],
    ];

    console.log(`Running ${checks.length} 3-Role RBAC & Club Isolation Security Tests (AC5 / R-06)...`);

    for (const [label, method, path, token, body, expectedStatus] of checks) {
      const headers = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      if (body) headers['Content-Type'] = 'application/json';

      const res = await fetch(`${base}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });

      assert.equal(
        res.status,
        expectedStatus,
        `FAILED [${label}]: expected HTTP ${expectedStatus}, got HTTP ${res.status}`
      );
      console.log(`  [PASS] HTTP ${res.status} — ${label}`);
    }

    console.log(`\nALL ${checks.length}/${checks.length} RBAC SECURITY TESTS PASSED (AC5 VERIFIED).`);
  } finally {
    if (clubBEventId) {
      await supabaseAdmin.from('events').delete().eq('id', clubBEventId);
    }
    if (clubBSurveyId) {
      await supabaseAdmin.from('surveys').delete().eq('id', clubBSurveyId);
    }
    for (const u of createdUsers) {
      await fetch(`${base}/api/auth/account`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${u.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ confirm: 'DELETE' }),
      }).catch(() => {});
    }
    server.close();
  }
}

runRbacSecuritySuite().catch((err) => {
  console.error('RBAC Security Suite FAILED:', err);
  process.exit(1);
});
