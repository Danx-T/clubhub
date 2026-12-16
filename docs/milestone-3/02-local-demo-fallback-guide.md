# Local Demo Fallback & Defense-Day Recovery Guide (Risk R-08)

| Field | Value |
| --- | --- |
| **Project** | ClubHub (`CLUBHUB-001`) — University Student Club Management Platform |
| **WBS Work Package** | `6.2.1` — Final Project Documentation & Team Oral Defense (Milestone 3) |
| **Mitigated Risks** | `R-08` (Supabase Free-Tier Auto-Pause / Quota Limit) & `R-09` (Hosting Availability) |
| **Author / Owner** | Muhammed Taha ŞEN (`MT`, Lead Developer & Risk `R-08` Owner) |
| **Recovery Time Objective (RTO)** | **≤ 10 minutes** (Milestone 2 Risk Register §5.3) |
| **Clean Restore Artifact** | `database/backup/clubhub_full_backup.sql` (`553` lines, `22,342` bytes, clean UTF-8, zero PII) |

---

## 1. Purpose & Activation Triggers

ClubHub is deployed live over HTTPS on zero-cost managed cloud tiers:
- **Frontend (Vercel):** https://clubhub-zeta.vercel.app
- **Backend API (Render EU Frankfurt):** https://clubhub-api-prod-qgfz.onrender.com
- **Database & Auth (Supabase EU `eu-central-1`):** `https://txhozzqgicjqdrbjhovg.supabase.co`

Because free-tier cloud services carry no paid SLA (`Risk R-08` / `R-09`), this playbook guarantees an uninterrupted Week 13 Oral Defense even if an external service stalls, hits a quota limit, or campus Wi-Fi blocks cloud hosts.

### Fallback Decision Matrix

| Trigger / Symptom During Defense | Recovery Scenario | Target RTO |
| --- | --- | :---: |
| Render free tier takes >30s to cold-start (first request timeout) | **Warm-up Wait** — refresh `/api/health` once; no fallback needed | `~45 sec` |
| Vercel or Render unreachable / `5xx`, while Supabase EU is online | **Scenario A:** Local Backend (`:4000`) + Local Frontend (`:5173`) → Live Supabase EU | **2 min** |
| Supabase EU project paused (7-day inactivity) or quota exceeded | **Scenario B:** Fresh Supabase EU Project + 1-click `clubhub_full_backup.sql` restore + Local App | **8 min** |
| Total campus internet outage (no cloud access at all) | **Scenario C:** Local Docker / Supabase CLI PostgreSQL + `clubhub_full_backup.sql` + Local App | **10 min** |

---

## 2. Pre-Defense Readiness Checklist (Run Before Entering Room)

Execute these checks **24 hours before** and again **30 minutes before** the oral defense on the presenter laptop:

1. **Wake up Render & verify live API health:**
   ```cmd
   curl https://clubhub-api-prod-qgfz.onrender.com/api/health
   ```
   Expected JSON: `"status": "ok"`, `"supabase": "connected"`, `"region": "eu-central-1"`.

2. **Run automated production & free-tier quota verification (`Risk R-08`):**
   ```cmd
   cd backend
   npm run prod:check
   ```
   Confirm all 7 tables are reachable, `SUPABASE_REGION=eu-central-1`, and row counts are well below free-tier limits.

3. **Run remote production smoke test suite (`5/5 PASS`):**
   ```cmd
   cd backend
   set API_BASE_URL=https://clubhub-api-prod-qgfz.onrender.com
   npm run smoke:test
   ```

4. **Confirm local fallback dependencies are already cached offline:**
   - `backend/node_modules` and `frontend/node_modules` installed (`npm install` already completed).
   - `backend/.env` and `frontend/.env` present locally (git-ignored) and verified against `backend/.env.example` / `frontend/.env.example`.
   - `database/backup/clubhub_full_backup.sql` present and unmodified (`553` lines).

---

## 3. Scenario A — 2-Minute Local App Fallback (Vercel or Render Down)

Use this if **Vercel** or **Render** is slow/unreachable while Supabase EU (`eu-central-1`) remains reachable. All live pilot clubs, accounts, events, surveys, and reports stay 100% intact.

### Step 1 — Verify Local Environment Files

**`backend/.env`:**
```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://txhozzqgicjqdrbjhovg.supabase.co
SUPABASE_ANON_KEY=<SUPABASE_PUBLISHABLE_KEY>
SUPABASE_SERVICE_ROLE_KEY=<SUPABASE_SECRET_KEY>
SUPABASE_REGION=eu-central-1
```

**`frontend/.env`:**
```env
VITE_API_BASE_URL=http://localhost:4000/api
VITE_SUPABASE_URL=https://txhozzqgicjqdrbjhovg.supabase.co
VITE_SUPABASE_ANON_KEY=<SUPABASE_PUBLISHABLE_KEY>
```

### Step 2 — Start Local Backend & Frontend (Two Terminals)

**Terminal 1 (Express REST API on port `4000`):**
```cmd
cd backend
npm run dev
```

**Terminal 2 (React + Vite UI on port `5173`):**
```cmd
cd frontend
npm run dev
```

### Step 3 — Verify Local Fallback Health
Open **http://localhost:5173** in Chrome and verify `http://localhost:4000/api/health` returns `200 OK`. Optionally run local smoke tests:
```cmd
cd backend
npm run smoke:test
```
*(Without `API_BASE_URL`, `npm run smoke:test` boots the local Express app in-process and verifies all 5 smoke checks.)*

---

## 4. Scenario B — 8-Minute Database Restore Fallback (Supabase Paused / Quota Hit)

Use this if the primary Supabase project pauses or hits a free-tier limit (`Risk R-08`).

1. **Create a new Supabase project** in region **`Central EU (Frankfurt) — eu-central-1`** (required for KVKK compliance `AC7`).
2. **Restore the complete database in one single step** using `database/backup/clubhub_full_backup.sql` (contains all 7 tables, triggers, foreign keys, RLS policies, `erase_user_personal_data()` KVKK RPC, and all 5 Turkish sample clubs in clean UTF-8):
   - **Option 1 (Supabase Dashboard — Fastest, No `psql` needed):** Open **SQL Editor → New Query**, paste the full contents of `database/backup/clubhub_full_backup.sql`, and click **Run**.
   - **Option 2 (CLI via `psql`):**
     ```cmd
     psql "<NEW_SUPABASE_POSTGRES_CONNECTION_URI>" -f database/backup/clubhub_full_backup.sql
     ```
3. **Copy the new project credentials** (`Project URL`, `Publishable key`, `Secret key`) into local `backend/.env` and `frontend/.env`.
4. **Verify all 7 tables and 5 seeded clubs:**
   ```cmd
   cd backend
   npm run db:verify
   npm run prod:check
   ```
   Expected: **8/8 checks OK** (`users`, `clubs`, `memberships`, `surveys`, `survey_responses`, `events`, `event_registrations`, `erase_user_personal_data`).
5. **Create quick demo accounts** via `/signup` (student accounts are self-service with KVKK consent; promote one board member and one SKS staff account in Supabase SQL Editor):
   ```sql
   UPDATE public.users SET role = 'staff' WHERE email = 'sks.pilot@clubhub.demo';
   UPDATE public.users
   SET role = 'board_member',
       board_club_id = (SELECT id FROM public.clubs WHERE name = 'Yazılım ve Yapay Zeka Kulübü' LIMIT 1)
   WHERE email = 'board.yazilim@clubhub.demo';
   ```
6. **Launch local Backend (`:4000`) & Frontend (`:5173`)** per Scenario A and continue the defense demo seamlessly.

---

## 5. Scenario C — 10-Minute Fully Offline Local Recovery (No Internet)

If campus Wi-Fi drops completely during the defense:

### Option C1 — Local Supabase CLI Stack (Full Auth + PostgreSQL + RLS Parity)
Requires Docker Desktop running locally with the Supabase CLI (`npx supabase`):
```cmd
npx supabase start
psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f database/backup/clubhub_full_backup.sql
```
Point `backend/.env` and `frontend/.env` to the local Supabase API URL (`http://127.0.0.1:54321`) and local anon/service keys printed by `npx supabase start`, then start `backend` (`:4000`) and `frontend` (`:5173`).

### Option C2 — Standalone Docker PostgreSQL Verification (Schema, RLS & Seed Inspection)
If only standalone Docker PostgreSQL is available (note: `database/backup/clubhub_full_backup.sql` references Supabase's `auth.users` schema, so create the lightweight `auth` stub first when testing on raw Postgres):
```cmd
docker run --name clubhub-pg-fallback -e POSTGRES_PASSWORD=clubhub -e POSTGRES_DB=clubhub -p 5432:5432 -d postgres:16
docker exec -i clubhub-pg-fallback psql -U postgres -d clubhub -c "CREATE SCHEMA IF NOT EXISTS auth; CREATE TABLE IF NOT EXISTS auth.users (id UUID PRIMARY KEY, email TEXT); CREATE OR REPLACE FUNCTION auth.uid() RETURNS UUID LANGUAGE sql AS $$ SELECT NULL::uuid $$; CREATE ROLE authenticated NOLOGIN; CREATE ROLE anon NOLOGIN;"
docker exec -i clubhub-pg-fallback psql -U postgres -d clubhub < database/backup/clubhub_full_backup.sql
```
Verify all 7 tables & 5 Turkish sample clubs immediately:
```cmd
docker exec -i clubhub-pg-fallback psql -U postgres -d clubhub -c "\dt public.*" -c "SELECT name, is_active FROM public.clubs;"
```

---

## 6. Live Demo Accounts & Pre-Populated Defense Data

All 9 live demo accounts on the production Supabase EU instance share the demo password **`ClubHub2026!`** (and are non-personal synthetic pilot accounts with zero real student PII):

| Role | Email | Assigned Club / Demo Purpose |
| --- | --- | --- |
| **SKS Staff (`staff`)** | `sks.pilot@clubhub.demo` | Cross-club SKS overview, Club CRUD, Board assignment, CSV reports |
| **Club Board (`board_member`)** | `board.yazilim@clubhub.demo` | Yazılım ve Yapay Zeka Kulübü (members, surveys, events, attendance, CSV) |
| **Club Board (`board_member`)** | `board.robotik@clubhub.demo` | Robotik ve Otomasyon Kulübü (identified survey, events) |
| **Club Board (`board_member`)** | `board.fotograf@clubhub.demo` | Fotoğrafçılık ve Görsel Sanatlar Kulübü (anonymous survey, events) |
| **Student (`student`)** | `ogrenci1@clubhub.demo` | Active member, registered attendee & completed survey examples |
| **Student (`student`)** | `ogrenci2@clubhub.demo` – `ogrenci5@clubhub.demo` | Multi-student registration, survey lock & RBAC `403` verification |

### Pre-Seeded Clubs (`database/003_seed_sample_clubs.sql`)
1. `Yazılım ve Yapay Zeka Kulübü`
2. `Robotik ve Otomasyon Kulübü`
3. `Fotoğrafçılık ve Görsel Sanatlar Kulübü`
4. `Girişimcilik ve Kariyer Kulübü`
5. `Doğa Sporları ve Gezi Kulübü`

---

## 7. Quick Troubleshooting Matrix

| Issue | Probable Cause | Instant Fix |
| --- | --- | --- |
| `Failed to fetch` on `/login` or `/signup` | `VITE_API_BASE_URL` points to wrong host or lacks `/api` suffix | Verify `frontend/.env` has `VITE_API_BASE_URL=http://localhost:4000/api` and restart `npm run dev` |
| CORS blocked in browser DevTools | `FRONTEND_URL` in `backend/.env` doesn't include `http://localhost:5173` | Set `FRONTEND_URL=http://localhost:5173` in `backend/.env` and restart `backend` |
| `EADDRINUSE` on port `4000` or `5173` | Previous Node/Vite process still running | Run `netstat -ano \| findstr :4000` then `taskkill /PID <pid> /F` |
| First Render API call takes ~40s | Render free-tier spin-down after 15 min idle | Hit `/api/health` 2 minutes before defense starts; stays warm while active |
| `401 Oturum süresi doldu` during demo | JWT access token expired (>1 hour) | App auto-redirects to `/login`; sign back in with `ClubHub2026!` |
