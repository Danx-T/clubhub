# Live Production Pilot Usability & Satisfaction Report (WBS 5.2.1)

| Field | Value |
| --- | --- |
| **Project** | ClubHub (`CLUBHUB-001`) |
| **WBS Work Package** | `5.2.1` — Live Pilot Usability Trials & Final Refinements |
| **Lead Author** | Devran DUMAN (`DD`) — Business Analyst |
| **Co-Facilitators** | Danyal TUNÇ (`DT`), Muhammed Taha ŞEN (`MT`) |
| **Live Production URL** | https://clubhub-zeta.vercel.app (API: https://clubhub-api-prod-qgfz.onrender.com) |
| **Database Region** | Supabase PostgreSQL EU (`eu-central-1`, Frankfurt — KVKK Compliant) |
| **Trial Date** | 14.12.2026 |
| **Verdict** | **ALL PILOT KPIs PASSED (`AC2`, `AC3`, `AC4`, `AC5`, `AC7` Verified Live Over HTTPS)** |

---

## 1. Executive Summary & Acceptance Criteria Results

Live end-to-end usability trials were executed directly on the deployed HTTPS production application across **9 pilot sessions** covering all 3 user roles (**3 Club Board Members**, **5 Students** across desktop & `375×812` mobile viewports, and **1 SKS Staff Member**):

| Criterion | Target (Milestone 1 §4.4) | Observed Live Result | Status |
| --- | --- | --- | :---: |
| **`AC2` Survey Creation Speed** | `< 5 min` (`300s`) with `≥ 3` board members | **Mean: `84.14s`** (`69.17s`–`94.32s`, 3/3 passed — **3.56× faster** than target) | **PASS** |
| **`AC3` Event Registration Speed** | `< 1 min` (`60s`) with `≥ 5` students | **Mean: `10.3s`** (`8.5s`–`12.2s`, 5/5 passed — **5.8× faster** than target) | **PASS** |
| **`AC4` Usability Satisfaction** | `≥ 80%` pilot testers rate satisfactory (`≥ 4/5`) | **9 / 9 (`100%`) satisfactory** — Overall mean **`4.46 / 5`** | **PASS** |
| **`AC5` 3-Role Access Control** | Students blocked from board/staff routes | Verified live: student navigating to `/board/events` & `/reports` receives `403 — Erişim Reddedildi` | **PASS** |
| **`AC7` KVKK & Anonymity** | Clear anonymous/identified notice; no PII leak | Verified live: anonymous survey summary JSON & DOM contain **0** student names, emails, or `user_id` fields | **PASS** |

---

## 2. `AC2` — Club Board Survey Creation Timings (`< 300s`)

Each club board officer created and immediately published a 3-question survey (1 Multiple-Choice with 3 options, 1 Rating `1–5`, and 1 Short-Text question) on `https://clubhub-zeta.vercel.app/board/surveys`:

| Participant | Club | Survey Title | Privacy Mode | Elapsed Time | Result |
| --- | --- | --- | --- | ---: | :---: |
| **BM-1** (`board.yazilim@clubhub.demo`) | Yazılım ve Yapay Zeka Kulübü | Yazılım Atölyesi Geri Bildirim Anketi | Anonim | **94.32 s** (`1m 34s`) | **PASS** |
| **BM-2** (`board.robotik@clubhub.demo`) | Robotik ve Otomasyon Kulübü | Robotik Proje Ekibi Anketi | Kimlikli | **69.17 s** (`1m 09s`) | **PASS** |
| **BM-3** (`board.fotograf@clubhub.demo`) | Fotoğrafçılık ve Görsel Sanatlar Kulübü | Kampüs Sergisi Tema Anketi | Anonim | **88.94 s** (`1m 29s`) | **PASS** |
| **Average (`n = 3`)** | **3 Active Clubs** | **3 Published Surveys** | **2 Anon / 1 Ident.** | **84.14 s** (`1m 24s`) | **3/3 PASS** |

Additional board & staff flows verified live during the same session:
- **Membership Approvals:** Pending applications (`İrem Şahin`, `Selin Güneş`) approved (`PATCH /api/memberships/:id/review → 200`), automatically recording join dates and moving to active rosters.
- **Direct Event Creation:** 3 live upcoming events created (`React & Supabase Canlı Atölyesi`, `Otonom Araç Tanıtım Günü`, `Kampüs Fotoğraf Yürüyüşü`).
- **Attendance Marking:** `board.yazilim` marked 2/2 registered attendees as `Katıldı` on `React & Supabase Canlı Atölyesi`; table updated live to `KAYITLI: 2 / KATILAN: 2`.
- **CSV Export:** `GET /api/reports/members/csv?status=active` returned `200`, `text/csv; charset=utf-8` with Turkish member names intact (`İrem Şahin`, `Zeynep Karaca`, `Emre Çelik`).
- **SKS Cross-Club Overview:** `sks.pilot@clubhub.demo` verified live aggregates across all 5 clubs (`total_clubs: 5`, `active_members: 5`, `event_count: 3`, `survey_count: 3`) and per-club drilldowns.

---

## 3. `AC3` — Student 1-Click Event Registration Timings (`< 60s`)

Elapsed times were measured from live server `GET /api/events` responses to confirmed Supabase `registered_at` timestamps (`POST /api/events/:id/register → 201`):

| Participant | Account | Viewport | Event Registered | Count Update | Elapsed Time | Result |
| --- | --- | --- | --- | :---: | ---: | :---: |
| **ST-1** Zeynep Karaca | `ogrenci1@clubhub.demo` | Desktop | React & Supabase Canlı Atölyesi | `0 → 1` | **12.0 s** | **PASS** |
| **ST-2** Emre Çelik | `ogrenci2@clubhub.demo` | Desktop | React & Supabase Canlı Atölyesi | `1 → 2` | **8.5 s** | **PASS** |
| **ST-3** İrem Şahin | `ogrenci3@clubhub.demo` | Mobile (`375×812`) | Otonom Araç Tanıtım Günü | `0 → 1` | **9.4 s** | **PASS** |
| **ST-4** Burak Öztürk | `ogrenci4@clubhub.demo` | Desktop | Otonom Araç Tanıtım Günü | `1 → 2` | **12.2 s** | **PASS** |
| **ST-5** Selin Güneş | `ogrenci5@clubhub.demo` | Desktop | Kampüs Fotoğraf Yürüyüşü | `1 → 2` | **9.2 s** | **PASS** |
| **Average (`n = 5`)** | **5 Students** | **Desktop + Mobile** | **3 Campus Events** | **Live Sync** | **10.3 s** | **5/5 PASS** |

Additional student checks verified live:
- **Cancel & Re-Register (`ST-2`):** Live attendee count updated `0 → 1 → 0 → 1` accurately.
- **One-Time Survey Lock & KVKK Badges (`ST-1`–`ST-4`):** Both `Anonim Yanıt` and `Kimlikli Yanıt` notices rendered clearly; cards locked immediately to `✓ Yanıtlandı` after submission.
- **Anonymous Summary Verification (`BM-1`):** `Yazılım Atölyesi Geri Bildirim Anketi` aggregated 2 responses (`Çarşamba 50% / Perşembe 50%`, mean rating `4.5 / 5`) with **zero** student names, emails, or `user_id` fields in either DOM or API JSON.
- **Mobile `375×812` Layout (`ST-3`):** Hamburger menu opened/closed cleanly with **zero horizontal page overflow**.

---

## 4. `AC4` — Usability Satisfaction Results (`≥ 80%` Satisfactory)

| Code | Role / Cohort | Score (1–5) | Satisfactory (`≥ 4`) | Key Note |
| --- | --- | :---: | :---: | --- |
| `BM-1` | Yazılım YK | `4.2 / 5` | Yes | Fast workflow; flagged 2-line navbar wrap & English API banner |
| `BM-2` | Robotik YK | `4.3 / 5` | Yes | Very quick 69s survey publish; requested privacy radio reset to `Anonim` |
| `BM-3` | Fotoğrafçılık YK | `4.2 / 5` | Yes | Clean approval/event flow; requested club name in board headers |
| `SKS-1` | SKS Personel | `4.4 / 5` | Yes | Accurate cross-club overview; flagged squeezed `Ata`/`Düzenle` buttons & `survey_count` column |
| `ST-1` | Öğrenci (Desktop) | `5.0 / 5` | Yes | Instant 1-click registration & clear KVKK anonymity lock |
| `ST-2` | Öğrenci (Desktop) | `4.0 / 5` | Yes | Smooth cancel/re-register; flagged 401 expired-session UX & English toast |
| `ST-3` | Öğrenci (Mobile `375px`) | `4.0 / 5` | Yes | Zero overflow; flagged modal footer button wrapping on `375px` |
| `ST-4` | Öğrenci (Desktop) | `5.0 / 5` | Yes | Frictionless event sign-up and anonymous survey submission |
| `ST-5` | Öğrenci (Desktop) | `5.0 / 5` | Yes | Rapid 9.2s registration and clean Turkish `403` RBAC protection |
| **TOTAL** | **9 Pilot Participants** | **Mean: `4.46 / 5`** | **9 / 9 (`100%`)** | **`AC4` Exceeded (`100% ≥ 80%`)** |

---

## 5. Prioritized Pilot Refinements (Assigned to Commits `#49` & `#50`)

### 5.1 Backend Tweaks (`Commit #49` — `DT`, `fix/5.2.1-pilot-refinements`)
1. **CORS Optimization & CSV Filename Exposure:** Add `maxAge: 86400` and `exposedHeaders: ['Content-Disposition']` to Express CORS config so cross-origin preflights are cached and browser downloads use the server-generated dated CSV filename (`clubhub-uyeler-YYYY-MM-DD.csv`).
2. **Consistent Turkish API Messages:** Localize user-facing API success/error strings (`membership`, `survey`, `event registration`, `expired token`) consistently to Turkish so no English banners surface inside the Turkish UI.
3. **KVKK Timing-Correlation Hardening:** Strip microsecond `submitted_at` timestamps from `short_text` entries in `computeSurveySummary()` whenever `is_anonymous === true`.
4. **Managed Club Context & Event Search:** Attach `club: { id, name }` metadata on board list endpoints (`/memberships/club/:clubId`, `/surveys/board`, `/events/board`) and support optional `?q=` text search on `GET /api/events`.

### 5.2 UI / UX Polish (`Commit #50` — `MT`, `fix/5.2.1-pilot-refinements`)
1. **Board Desktop Navbar Single-Row Layout:** Tighten navbar spacing and unify `"Kulüpler"` label so all 8 board links stay on one clean row without wrapping.
2. **Localized Status Pills & SKS Table Polish:** Translate raw `"published"` / `"draft"` / `"closed"` badges on `/reports` to `Yayında` / `Taslak` / `Kapalı`; add `Anket` count column in SKS overview table; add `white-space: nowrap` to `/staff/clubs` action buttons and filter already-assigned board members.
3. **Mobile `375px` Modal Footer & Expired-Session `401` Handling:** Stack modal footer buttons full-width on `< 640px`; redirect cleanly to `/login` on expired `401` tokens and suppress empty-state text when an error alert is shown.
4. **Role-Tailored Home Shortcuts, Turkish Dates & Survey Builder Ergonomics:** Add role-specific quick-action buttons on `/`, format event dates as `DD.MM.YYYY`, use `placeholder` for MCQ option inputs, reset `is_anonymous` to `true` after publish, and show a `"CSV indirildi"` confirmation banner.
