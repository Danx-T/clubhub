# ClubHub (`CLUBHUB-001`) — `v1.0`

> **Survey, Membership and Participation Management Platform for Student Clubs**  
> Haliç University — SEN4100 Software Project Management • Sponsor: Asst. Prof. M. Fatih Mintaş

ClubHub replaces scattered spreadsheets and messaging groups with a single responsive web platform where student clubs manage **memberships**, **surveys**, **events & attendance**, and **Excel-compatible summary reports** with KVKK-compliant data minimization (`eu-central-1`).

---

## Live Production Deployment (`v1.0`)

| Service | Live URL / Region | Platform |
| --- | --- | --- |
| **Web Application (HTTPS)** | https://clubhub-zeta.vercel.app | Vercel (React 18 + Vite SPA) |
| **REST API & Health Check** | https://clubhub-api-prod-qgfz.onrender.com/api/health | Render EU (Node.js + Express ESM) |
| **Database & Managed Auth** | Supabase PostgreSQL — EU Central (`eu-central-1`, Frankfurt) | Supabase (7 Tables + RLS + KVKK RPC) |
| **Scrum Board (17 / 17 Done)** | https://github.com/users/Danx-T/projects/2 | GitHub Projects |

> *Note:* Render's free tier spins down after 15 minutes of inactivity; the first request after idle wakes the API in ~20–40 seconds, after which responses are instant.

---

## Tech Stack

- **Frontend:** React 18 + Vite + React Router v6 — Responsive desktop & `375×812` mobile web UI
- **Backend:** Node.js + Express ESM REST API (`Helmet`, strict `CORS`, JWT + 3-role RBAC middleware)
- **Database & Auth:** Supabase (PostgreSQL, EU region `eu-central-1`, Row-Level Security, Managed Auth)
- **CI/CD & Governance:** GitHub Actions CI (`ClubHub CI & Staging Check`), GitFlow (`topic → dev → main → v1.0`), GitHub Projects (4 × 2-week Scrum Sprints)

---

## 6 Core MVP Modules (100% Scope — `AC1`–`AC8` Verified)

1. **User Authentication, 3-Role RBAC & KVKK (`WBS 3.2.1`)** — Email/password signup & login, 3 roles (`student`, `board_member`, `staff`), explicit KVKK consent modal & logging, EU data region disclosure, self-service permanent account deletion (`DELETE /api/auth/account`).
2. **Club Management (`WBS 4.1.1`)** — Student club directory with search & detail modal; staff-only club CRUD and board member assignment/revocation.
3. **Club Membership (`WBS 4.1.2`)** — Student club applications with duplicate guard (`409`), board approve/reject queue, automatic join dates, active/inactive member roster.
4. **Survey Engine (`WBS 4.2.1`)** — Dynamic builder (`mcq`, `rating` 1–5, `short_text` stored in JSONB), explicit anonymous/identified toggle, DB-enforced single response per student, aggregated summaries stripping PII & timing metadata when anonymous.
5. **Events & Attendance Tracking (`WBS 4.3.1`)** — Direct board event creation (no approval workflow), one-click student register/cancel with live counts, post-event attendance checklist.
6. **Summary Reports & UTF-8 BOM CSV Export (`WBS 4.4.1`)** — Live aggregates (board: own club; staff: all clubs) + Excel-safe UTF-8 BOM (`0xEF 0xBB 0xBF`) Turkish-character CSV member roster export.

*(All 8 Scope §4.5 exclusions — event approvals, payments, native apps, OBS/SSO, room booking, email/SMS alerts, heavy BI charts, and social chat — are strictly deferred to v2.0.)*

---

## Key Project Documentation (`docs/`)

| Deliverable | Document Link |
| --- | --- |
| **Milestone 1 (Initiation, Charter, Scope & TELOS)** | [docs/milestone-1/](docs/milestone-1/) |
| **Milestone 2 (WBS, FP/COCOMO, PERT/CPM & Risk Register)** | [docs/milestone-2/](docs/milestone-2/) |
| **Milestone 3 — Consolidated IEEE Final Documentation** | [docs/milestone-3/04-final-ieee-project-documentation.md](docs/milestone-3/04-final-ieee-project-documentation.md) |
| **Milestone 3 — Git SCM Audit Report** | [docs/milestone-3/01-git-scm-audit-report.md](docs/milestone-3/01-git-scm-audit-report.md) |
| **Milestone 3 — Final 13-Week EVM & CCB Report** | [docs/milestone-3/03-final-evm-and-closure-report.md](docs/milestone-3/03-final-evm-and-closure-report.md) |
| **Milestone 3 — Oral Defense Slides & Live Demo Script** | [docs/milestone-3/05-oral-defense-slides-and-demo-script.md](docs/milestone-3/05-oral-defense-slides-and-demo-script.md) |
| **Milestone 3 — Final Acceptance Checklist (`v1.0`)** | [docs/milestone-3/06-final-acceptance-checklist-v1.0.md](docs/milestone-3/06-final-acceptance-checklist-v1.0.md) |
| **Defense-Day Local Demo Fallback Playbook (`Risk R-08`)** | [docs/milestone-3/02-local-demo-fallback-guide.md](docs/milestone-3/02-local-demo-fallback-guide.md) |
| **QA, 3-Role RBAC & KVKK Test Report (`60/60 PASS`)** | [docs/testing/functional-and-rbac-test-report.md](docs/testing/functional-and-rbac-test-report.md) |
| **Live Production Pilot Usability Report (`AC2`–`AC4`)** | [docs/testing/pilot-usability-report.md](docs/testing/pilot-usability-report.md) |
| **Short End-User Guide (Turkish)** | [docs/user-guide/clubhub-end-user-guide.md](docs/user-guide/clubhub-end-user-guide.md) |

---

## Repository Structure

```text
software_pm/
├── .github/workflows/      # GitHub Actions CI (ci-staging.yml)
├── backend/                # Node.js + Express ESM REST API
│   ├── src/
│   │   ├── config/         # Environment & Supabase EU client config
│   │   ├── controllers/    # Route handlers across all 6 MVP modules
│   │   ├── middleware/     # JWT auth, 3-role RBAC & payload validation
│   │   ├── routes/         # Modular Express routers
│   │   ├── scripts/        # Automated DB verify, RBAC, E2E, prod & smoke suites
│   │   ├── utils/          # UTF-8 BOM Excel CSV generator
│   │   ├── app.js          # Express app, Helmet & CORS configuration
│   │   └── server.js       # HTTP server entry point
│   ├── .env.example
│   └── package.json
├── frontend/               # React 18 + Vite responsive web application
│   ├── src/
│   │   ├── components/     # Navbar, ProtectedRoute, KVKK & delete modals
│   │   ├── context/        # AuthContext session state
│   │   ├── pages/          # Role-guarded views for all 6 modules
│   │   ├── services/       # Fetch API wrapper with 401 redirect handling
│   │   ├── styles/         # Global responsive stylesheet (desktop + 375px mobile)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── database/               # PostgreSQL DDL, RLS, KVKK RPC, seed & full backup
│   ├── 001_initial_schema.sql
│   ├── 002_rls_and_kvkk.sql
│   ├── 003_seed_sample_clubs.sql
│   └── backup/clubhub_full_backup.sql
├── docs/                   # M1, M2, M3 IEEE, Requirements, Design, QA, Pilot & Guide
└── render.yaml             # Render EU production web service manifest
```

---

## Local Development & Verification Commands

### 1. Backend API (`http://localhost:4000`)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Automated verification suites (`backend/`):
- `npm run db:verify` — Verifies all 7 PostgreSQL tables & KVKK erasure RPC (`8/8`)
- `npm run test:rbac` — Runs 22-case 3-role negative RBAC security matrix (`22/22`)
- `npm run test:acceptance` — Runs 17-case 6-module E2E, KVKK & UTF-8 BOM CSV audit (`17/17`)
- `npm run prod:check` — Validates HTTPS, `eu-central-1` region & Supabase free-tier row counts
- `npm run smoke:test` — Runs 5-check smoke suite (set `API_BASE_URL=https://clubhub-api-prod-qgfz.onrender.com` for remote check)

### 2. Frontend Web App (`http://localhost:5173`)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

---

## Git & Branching Rules

- `main` (production `v1.0`) and `dev` (integration) follow strict PR-based promotion (`topic → dev → main → tag`).
- Work is isolated in WBS-prefixed branches from `dev` (e.g., `feat/3.2.1-auth-rbac`, `docs/6.2.1-m3-closure`) and verified by GitHub Actions CI before merging.

---

## Project Squad

| Code | Member | Student ID | Role |
| --- | --- | --- | --- |
| **DT** | Danyal TUNÇ | `23091390009` | Project Manager / Developer & Tester |
| **DD** | Devran DUMAN | `22092090021` | Business Analyst / Developer & Tester |
| **MT** | Muhammed Taha ŞEN | `22092090030` | Lead Developer / Tester |
