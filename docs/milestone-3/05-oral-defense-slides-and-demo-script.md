# Milestone 3 — Team Oral Defense Slide Deck Outline & Live Demo Walkthrough

| Field | Value |
| --- | --- |
| **Project** | ClubHub: Survey, Membership and Participation Management Platform for Student Clubs (`CLUBHUB-001`) |
| **Course & Institution** | SEN4100 — Software Project Management, Haliç University |
| **Sponsor / Jury** | Asst. Prof. M. Fatih Mintaş |
| **WBS Work Package** | `6.2.1` — Final Project Documentation (IEEE Format) & Team Oral Defense (Milestone 3) |
| **Lead Author** | Devran DUMAN (`DD`, Business Analyst) |
| **Presenters (Equal Split)** | **Part 1:** Danyal TUNÇ (`DT`) • **Part 2:** Muhammed Taha ŞEN (`MT`) • **Part 3:** Devran DUMAN (`DD`) • **Demo:** Full Squad |
| **Target Duration** | **15 Minutes** (`10 min` structured slides + `5 min` live HTTPS production demo) + Q&A |
| **Live Production URL** | https://clubhub-zeta.vercel.app (API: https://clubhub-api-prod-qgfz.onrender.com) |
| **Fallback Playbook** | [02-local-demo-fallback-guide.md](02-local-demo-fallback-guide.md) (`Risk R-08` — ≤ 10 min recovery) |

---

## 1. Presentation Structure & Timing Allocation

| Segment | Slides | Lead Speaker | Time | Focus Area |
| --- | :---: | --- | :---: | --- |
| **Part 1: Management, Scope & EVM** | `1–4` | Danyal TUNÇ (`DT`) | `3.5 min` | Vision, MVP vs. §4.5 Exclusions, WBS/CPM, Final EVM & Risks |
| **Part 2: Architecture, Security & SCM** | `5–8` | Muhammed Taha ŞEN (`MT`) | `3.5 min` | 3-Tier Cloud Stack, 7-Table DB/KVKK, 3-Role RBAC (`22/22`), Git SCM (`46/46` CI) |
| **Part 3: Requirements, Pilot & Closure** | `9–11` | Devran DUMAN (`DD`) | `3.0 min` | User Stories, Board, Controlled Live Pilot (`AC2–AC4`), `AC1–AC8` Verdict |
| **Part 4: Live Production Walkthrough** | `12` | All 3 (`MT → DD → DT → MT`) | `5.0 min` | Live HTTPS end-to-end demo across all 3 roles + KVKK self-delete |
| **TOTAL** | **12 Slides** | **Balanced 3-Member Delivery** | **15.0 min** | Followed by Instructor Q&A |

---

## 2. Slide-by-Slide Deck Content (12 Slides)

### Part 1 — Danyal TUNÇ (`DT`, Project Manager — 3.5 min)

#### Slide 1: Title & Squad Overview (`0:30`)
- **Title:** ClubHub (`CLUBHUB-001`) — University Student Club Management Platform
- **Subtitle:** SEN4100 Software Project Management — Milestone 3 Final Defense (`v1.0`)
- **Team:** Danyal TUNÇ (`DT` — PM / Dev & Tester), Devran DUMAN (`DD` — BA / Dev & Tester), Muhammed Taha ŞEN (`MT` — Lead Dev & Tester)
- **Sponsor:** Asst. Prof. M. Fatih Mintaş — Haliç University
- **Visual:** Clean screenshot of live `https://clubhub-zeta.vercel.app` landing page + live HTTPS badge.

#### Slide 2: Problem Statement, MVP Scope & Strict Boundaries (`1:00`)
- **Campus Problem:** Fragmented student club workflows across spreadsheets, ad-hoc web forms, and chat groups cause duplicate records, poor SKS visibility, and weak KVKK compliance.
- **6 Delivered MVP Modules (§4.1):**
  1. Auth, 3-Role RBAC (`student`, `board_member`, `staff`) & KVKK Compliance
  2. Club Profiles & SKS Staff Board Assignment
  3. Club Membership Application, Approval Queue & Roster
  4. Dynamic Survey Engine (`mcq`, `rating`, `short_text`, anonymity toggle, 1-response lock)
  5. Direct Event Records, 1-Click Registration/Cancel & Attendance Checklist
  6. Live Summary Reports & Excel-Ready UTF-8 BOM CSV Export
- **8 Explicit Scope Exclusions Protected (§4.5 / Risk `R-03`):** No event approval workflow, payments/tickets, native apps, OBS/SSO, room booking, email/SMS alerts, heavy BI charts, or social chat.

#### Slide 3: WBS, Effort Estimation & 65-Day CPM Schedule (`1:00`)
- **WBS Decomposition:** 6 Control Accounts • 14 Deliverables • **17 Work Packages** (`9h–15h` each, 100% Rule & 8/80 Rule compliant).
- **Multi-Method Estimation:**
  - Agile Planning Poker: **`88 SP`** (16.2 SP avg velocity across 4 non-overlapping 2-week sprints).
  - Albrecht Function Points: **`161 UFP` → `159.39 Adjusted FP`** (`VAF = 0.99`).
  - Basic COCOMO Organic (`8.11 PM / ~1,297h`) vs. **`180h` Academic Time-Box:** Reconciled via Supabase BaaS + React 18 reuse (delivered **`8,282`** total lines of code/SQL/tests across backend, frontend, and DB).
- **Schedule:** **65 Working Days (13 Weeks)** Critical Path (13 nodes, `σ_CP = 3.02 days`); all 3 formal milestones (M1 Wk 4, M2 Wk 7, M3 Wk 13) delivered on schedule.

#### Slide 4: Final EVM Performance, CCB & Risk Register Closure (`1:00`)
- **Final Gate 6 EVM (Week 13 / Day 65):**
  - `BAC = PV = EV = AC = 180.0h` (`88 / 88 SP`) • **`SPI = 1.00`** • **`CPI = 1.00`**
  - **Direct Cash Cost:** **`0 TRY`** (100% free tiers) • **Contingency Reserve Used:** `0.0h / 18.0h`
  - **Balanced Squad Load:** `DT: 60.0h`, `DD: 60.0h`, `MT: 60.0h` (`≤ 6.0h/week` cap maintained).
- **CCB Discipline:** `0` unauthorized scope changes; minor QA fixes (`DEF-01`–`DEF-05`) and pilot UX refinements (`#49–#50`) absorbed cleanly within existing WBS budgets.
- **10 Risks Closed (`R-01`–`R-10`):** Zero unmitigated Red/Yellow threats; `R-08` backed by a zero-PII SQL restore dump and 10-minute local fallback guide.

---

### Part 2 — Muhammed Taha ŞEN (`MT`, Lead Developer — 3.5 min)

#### Slide 5: 3-Tier Cloud Architecture & Managed HTTPS (`0:50`)
- **Frontend:** React 18 + Vite Responsive SPA hosted on **Vercel HTTPS** (`clubhub-zeta.vercel.app`).
- **Backend API:** Node.js + Express ESM REST API (`Helmet`, strict `CORS`, JWT middleware) hosted on **Render EU Frankfurt** (`clubhub-api-prod-qgfz.onrender.com`).
- **Database & Auth:** **Supabase PostgreSQL 15 + Managed Auth** in **EU Central (`eu-central-1`)** — zero custom password crypto or manual SSL maintenance (`Risk R-09`).
- **Visual:** 3-tier Mermaid architecture diagram from `04-final-ieee-project-documentation.md` §4.1.

#### Slide 6: 7-Table PostgreSQL Schema & KVKK Privacy-by-Design (`0:50`)
- **7 Normalized Tables (`001_initial_schema.sql`):** `users`, `clubs`, `memberships`, `surveys` (`JSONB` questions), `survey_responses` (`UNIQUE (survey_id, user_id)`), `events`, `event_registrations`.
- **KVKK Compliance (`AC7` / `Risk R-04`):**
  - Data Minimization: only `full_name`, `email`, `role`, `kvkk_consent` stored in `public.users`.
  - Explicit KVKK consent modal required before signup (`HTTP 400` if omitted).
  - EU Frankfurt storage (`eu-central-1`) + self-service permanent erasure (`DELETE /api/auth/account` invoking `erase_user_personal_data()`).
  - Anonymous survey summaries strip `user_id`, names, emails, and microsecond `submitted_at` timestamps.

#### Slide 7: 3-Role RBAC Security & 65/65 QA Verification (`0:55`)
- **Defense-in-Depth (`AC5` / `Risk R-06`):** Express `authenticate` + `requireRole` + `requireClubAccess` middleware paired with PostgreSQL Row-Level Security (RLS) on all 7 tables.
- **Automated + Browser Verification (`65 / 65 PASS — 100%`):**
  - `8/8` Schema/RLS verify (`db:verify`) • `6/6` Membership flow (`test:membership`)
  - **`22/22` 3-Role Negative RBAC Security Suite (`test:rbac`)** — student & cross-club board access strictly blocked (`403`)
  - **`17/17` 6-Module E2E Acceptance & KVKK Audit (`test:acceptance`)** — including UTF-8 BOM (`0xEF 0xBB 0xBF`) Turkish Excel CSV byte verification
  - `6/6` Live Chrome Desktop & `375×812` Mobile QA + `1/1` Vite Build + `5/5` Remote Render Smoke Tests
- **Quality Gate (`AC6`):** All 5 QA defects (`DEF-01`–`DEF-05`) closed; **0 open critical/blocking defects**.

#### Slide 8: Git SCM Audit, CI/CD & Risk `R-08` Defense Fallback (`0:55`)
- **Git Discipline (`Danx-T/software_pm`):**
  - `topic → dev → main → v1.0` workflow • **56 planned commits** balanced across squad (`DT: 19`, `DD: 18`, `MT: 19`).
  - **23 merged Pull Requests** (`#18`–`#40`) • **17/17 WBS Issues** closed & `Done` on GitHub Projects #2.
  - **GitHub Actions CI:** **`46 / 46` (`100%`) green runs** (Node 20 syntax check + Vite production build).
  - **Zero Secret Hygiene Leaks:** `0` `.env` files ever committed in full Git history.
- **Resilience (`Risk R-08`):** Zero-PII single-file backup (`database/backup/clubhub_full_backup.sql`, `553` lines) + 2/8/10-minute local recovery playbook ready on presenter laptop.

---

### Part 3 — Devran DUMAN (`DD`, Business Analyst — 3.0 min)

#### Slide 9: Requirements Traceability, Scrum Board & Responsive UI (`0:55`)
- **End-to-End Traceability:** Every feature traces cleanly from Scope §4.1 → User Stories (`US-101`–`US-602`) → GitHub Issues (`#1`–`#17`) → GitHub Projects Board #2 (6 Scrum columns) → Pull Requests → Verification Tests.
- **Responsive Design (`2.2.2`):** Clean desktop navigation + `375×812` mobile viewport support (hamburger menu, stacked modal actions, zero horizontal overflow).
- **Onboarding Deliverable (`6.1.1`):** Concise Turkish End-User Guide (`clubhub-end-user-guide.md`) covering Students, Club Boards, and SKS Staff.

#### Slide 10: Live HTTPS Controlled Pilot Usability Results (`1:05`)
- **Transparent Methodology:** **9 controlled synthetic pilot sessions** executed directly on live production (`https://clubhub-zeta.vercel.app`) using dedicated non-personal demo accounts (`ClubHub2026!`, zero real student PII) across desktop and `375×812` mobile viewports:
  - **`AC2` Survey Creation (`< 300s`):** 3 board sessions (`94.32s`, `69.17s`, `88.94s`) → **Mean `84.14s`** (**3.56× faster** than target).
  - **`AC3` Event Registration (`< 60s`):** 5 student sessions (`8.5s`–`12.2s`, incl. mobile) → **Mean `10.3s`** (**5.8× faster** than target).
  - **`AC4` Usability Rating (`≥ 80%`):** **`9 / 9` (`100%`) satisfactory** — Overall mean **`4.46 / 5`**.
- **Real Refinements Shipped (`#49–#50`, `PR #36–#37`):** CORS `Content-Disposition` CSV filename header, full Turkish API messages, anonymous timestamp stripping, single-row board navbar, mobile `375px` modal button stacking, and `401` session-expiry redirect.

#### Slide 11: Final `AC1`–`AC8` Acceptance Matrix & Lessons Learned (`1:00`)
- **8 / 8 Acceptance Criteria Verified:** `AC1` (100% must-have pass), `AC2` (`84.14s`), `AC3` (`10.3s`), `AC4` (`100% / 4.46`), `AC5` (`22/22` RBAC), `AC6` (`0` blockers), `AC7` (KVKK EU + consent + self-delete), `AC8` (M1/M2/M3 on time).
- **Key Lessons Learned:**
  1. Early Week 4 staging CI/CD eliminated late integration surprises.
  2. Server RBAC + PostgreSQL RLS + DB unique constraints beat client-only checks.
  3. Live browser testing caught real UX/CORS issues invisible to unit scripts.
  4. Strict §4.5 CCB scope discipline enabled a complete 3-student MVP inside 180h.
- **v2.0 Post-Course Wishlist:** University OBS/SSO, optional SKS event approval, email/push alerts, venue booking.

---

### Part 4 — Slide 12: Live Production Demo Walkthrough (`5.0 min` — All 3 Presenters)

> **Pre-Flight Check (5 min before starting):** Open `https://clubhub-api-prod-qgfz.onrender.com/api/health` in a browser tab so Render free tier is already warm (`200 OK`, `"region": "eu-central-1"`). Have `https://clubhub-zeta.vercel.app` open in Chrome (normal window) plus a second Incognito window if desired.

| Step & Time | Presenter | Role / Account | Exact Live Actions to Perform on `https://clubhub-zeta.vercel.app` | Criteria Shown |
| --- | :---: | --- | --- | :---: |
| **Act 1 (`1:00`)**<br>Health, KVKK Signup & RBAC Block | **`MT`** | Fresh Temp Student<br>(`demo.savunma@clubhub.demo`) | 1. Briefly show `/api/health` JSON (`supabase: connected`, `eu-central-1`).<br>2. Open `/signup` → try submitting **without** checking KVKK box (blocked!) → click **KVKK Aydınlatma Metni** modal → accept → register temp student.<br>3. Manually type `/staff/clubs` in URL bar → show **`403 — Erişim Reddedildi`** RBAC guard. | `AC5`, `AC7` |
| **Act 2 (`1:30`)**<br>Club Board Workflow & Excel CSV | **`DD`** | Club Board<br>`board.yazilim@clubhub.demo`<br>(`ClubHub2026!`) | 1. Sign in as Yazılım YK → show single-row board navbar & `/` quick actions.<br>2. Open `/board/surveys` → open **Özet** on `Yazılım Atölyesi Geri Bildirim Anketi` (show aggregated results with **0** student names/emails!).<br>3. Open `/board/events` → show `React & Supabase Canlı Atölyesi` attendance sheet (`Katıldı` checklist).<br>4. Open `/reports` → click **Üye Listesi CSV İndir** (`clubhub-uyeler-YYYY-MM-DD.csv` UTF-8 BOM download with Turkish characters intact). | `AC1`, `AC2`, `AC7` |
| **Act 3 (`1:30`)**<br>SKS Staff Overview & Club Admin | **`DT`** | SKS Staff<br>`sks.pilot@clubhub.demo`<br>(`ClubHub2026!`) | 1. Sign in as SKS Staff → open `/reports` → show **SKS Genel Bakış** across all 5 seeded clubs (Active Members, Events, Surveys counts) + club drilldown.<br>2. Open `/staff/clubs` → show Club CRUD & Board Officer Assignment controls (proving staff-only governance).<br>3. Briefly resize viewport to `375px` (Chrome DevTools) or show mobile menu for responsiveness. | `AC1`, `AC5` |
| **Act 4 (`1:00`)**<br>Student Flow & KVKK Self-Delete | **`MT`** | Temp Student<br>(`demo.savunma@clubhub.demo`) | 1. Sign back into the temporary student account from Act 1.<br>2. Open `/events` → click **Katıl** (1-click registration, count increments live) → click **İptal Et** (count decrements live).<br>3. Open `/account` → show EU region & consent timestamp → click **Hesabımı Kalıcı Olarak Sil** → confirm deletion → show redirect and login rejection (`401`), leaving production DB 100% clean! | `AC3`, `AC7` |

**If Live Cloud Stalls (`Risk R-08`):** Immediately switch to the pre-warmed local fallback on `http://localhost:5173` (`backend` on `:4000`) per [02-local-demo-fallback-guide.md](02-local-demo-fallback-guide.md) and continue Acts 1–4 without losing more than 2 minutes.

---

## 3. Instructor Q&A Preparation (Transparent & Accurate Answers)

| Likely Jury Question | Recommended Honest, Evidence-Backed Answer |
| --- | --- |
| **"How did you finish in 180 hours when Basic COCOMO estimated ~1,297 hours?"** | Basic COCOMO (1981) assumes custom from-scratch engineering without modern BaaS. By adopting Supabase Managed Auth + PostgreSQL/RLS, React 18, and Express—and strictly enforcing all 8 Scope §4.5 exclusions via the CCB—we avoided building custom auth crypto, email servers, or BI engines and fit the full 6-module MVP inside 180h. |
| **"Why are `SPI` and `CPI` both `1.00` across every gate?"** | We managed the academic project on a strict Scrum time-box (`≤ 6.0h/wk` per student). Rather than expanding scope or hours, every minor QA defect (`DEF-01`–`DEF-05` in `5.1.1`) and pilot UX improvement (`#49–#50` in `5.2.1`) was absorbed inside its existing sprint package budget, keeping actual effort aligned with the 180h baseline and preserving the 18h contingency reserve. |
| **"Were the Week 12 pilot tests conducted with real Haliç University students or simulated accounts?"** | To guarantee zero real personal data exposure under KVKK (`AC7`) and keep our evidence 100% verifiable without fabricated endorsements, we ran **9 controlled synthetic pilot simulations** directly on our live HTTPS production URL (`clubhub-zeta.vercel.app`) across desktop and `375×812` mobile Chrome sessions, measuring real server-to-DB completion times (`AC2: 84.14s`, `AC3: 10.3s`) and fixing 8 real UX/CORS issues uncovered during those trials. |
| **"How do you prove a student cannot bypass React routes and call a board or staff API directly?"** | React `ProtectedRoute` is only UX. Every Express API endpoint enforces `authenticate` (Supabase JWT verification), `requireRole`, and `requireClubAccess` (`board_club_id` match), backed by PostgreSQL RLS policies. Our automated `npm run test:rbac` script executes **22 negative API attacks** directly against the server (`student` & cross-club `board_member`) and asserts HTTP `401`/`403` on every single one (`22/22 PASS`). |
| **"How is KVKK compliance technically enforced beyond just showing a checkbox?"** | Four concrete controls: (1) Data minimization — `public.users` stores only name, email, role, and consent timestamp; (2) EU hosting — Supabase PostgreSQL runs in Frankfurt (`eu-central-1`); (3) Anonymous survey isolation — `is_anonymous` strips identity and microsecond `submitted_at` timestamps from summaries; (4) Right to erasure — `DELETE /api/auth/account` invokes `erase_user_personal_data()` and deletes the `auth.users` record permanently. |
| **"What happens if Render or Supabase free tier goes down or pauses?"** | Render free tier sleeps after 15 minutes idle (wakes in ~40s via `/api/health`). For a true outage or Supabase 7-day auto-pause (`Risk R-08`), we maintain a zero-PII single-file SQL backup (`database/backup/clubhub_full_backup.sql`, 553 lines) and a verified 2/8/10-minute local fallback guide to restore onto a fresh EU project or local Docker/Supabase CLI stack. |
