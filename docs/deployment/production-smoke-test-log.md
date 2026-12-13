# Production Cutover & Smoke Test Log (WBS 6.1.1)

| Field | Value |
| --- | --- |
| **Project** | ClubHub (`CLUBHUB-001`) |
| **WBS Work Package** | `6.1.1` — Production Release Cutover, Final Smoke Verification & Short End-User Guide |
| **Release Lead** | Danyal TUNÇ (`DT`) |
| **Cutover Path** | `chore/6.1.1-prod-release → dev → main` (first full MVP release cutover to `main`) |
| **Database Target** | Supabase PostgreSQL EU (`eu-central-1` — HTTPS enforced) |

---

## 1. Pre-Cutover Automated Verification Summary

| Check | Command | Result |
| --- | --- | --- |
| **Production Env, SSL & Quota Check** | `cd backend && npm run prod:check` | **PASS** — HTTPS verified, `eu-central-1`, 7 tables live, 5 seeded clubs |
| **Production Smoke Suite (5 checks)** | `cd backend && npm run smoke:test` | **PASS** — 5/5 passed (`/`, `/api/health`, `/api/auth/kvkk-notice`, auth & CSV guards) |
| **3-Role RBAC Security Suite** | `cd backend && npm run test:rbac` | **PASS** — 22/22 passed (`AC5` / `R-06`) |
| **6-Module E2E Acceptance + KVKK Suite** | `cd backend && npm run test:acceptance` | **PASS** — 17/17 passed (`AC1`, `AC7`, UTF-8 BOM `efbbbf` CSV) |
| **Frontend Production Bundle** | `cd frontend && npm run build` | **PASS** — Vite production bundle built cleanly with 0 errors |

---

## 2. Desktop & Mobile (`375×812`) Smoke Walkthrough Checklist

| Step | Flow Tested | Desktop | Mobile (`375×812`) | Result |
| --- | --- | :---: | :---: | --- |
| 1 | Signup with KVKK disclosure modal (`eu-central-1`) & login | Pass | Pass | **PASS** |
| 2 | Club Directory (`/clubs`) listing 5 seeded Turkish clubs & detail modal | Pass | Pass | **PASS** |
| 3 | Apply to club → duplicate guard (`409`) → `/memberships` status check | Pass | Pass | **PASS** |
| 4 | Active Surveys (`/surveys`), Events (`/events`) & My Registrations (`/my-registrations`) | Pass | Pass | **PASS** |
| 5 | Role isolation: student blocked (`403`) on `/staff/clubs` & `/board/members` | Pass | Pass | **PASS** |
| 6 | Board/Staff summary reports & UTF-8 BOM Excel CSV export (`efbbbf`) | Pass | Pass | **PASS** |
| 7 | Self-service KVKK Account Deletion (`DELETE` confirmation) & cleanup | Pass | Pass | **PASS** |

- **Browser Console Errors / Warnings:** `0` errors, `0` warnings.
- **Mobile Horizontal Overflow (`375px`):** None (`scrollWidth === 375`).

---

## 3. Re-Running Smoke Tests Against Live Hosted URL

Once `main` is connected on Render (`clubhub-api-prod`) and Vercel, re-verify the live HTTPS endpoint directly:

```bash
cd backend
API_BASE_URL=https://<your-render-prod-service>.onrender.com npm run smoke:test
```
