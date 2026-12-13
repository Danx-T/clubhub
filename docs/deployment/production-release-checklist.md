# Production Release Secrets, SSL & Backup Checklist (WBS 6.1.1)

| Field | Value |
| --- | --- |
| **Project** | ClubHub (`CLUBHUB-001`) |
| **WBS Work Package** | `6.1.1` — Production Release Cutover, Final Smoke Verification & End-User Guide |
| **Release Engineer** | Muhammed Taha ŞEN (`MT` — Env/SSL/Backup) & Danyal TUNÇ (`DT` — Cutover & Smoke Tests) |
| **Risks Addressed** | `R-08` (Supabase free-tier quota & backup dump), `R-09` (Managed HTTPS/SSL via Vercel & Render) |

---

## 1. Environment Secrets Matrix (Never Committed to Git)

| Service | Branch | Variable | Purpose |
| --- | --- | --- | --- |
| **Render (`clubhub-api-prod`)** | `main` | `NODE_ENV=production` | Production Express runtime |
| **Render (`clubhub-api-prod`)** | `main` | `FRONTEND_URL` | Allowed CORS origin(s), e.g. `https://<prod-app>.vercel.app` (supports comma-separated list) |
| **Render (`clubhub-api-prod`)** | `main` | `SUPABASE_URL` | `https://<project-ref>.supabase.co` (HTTPS enforced) |
| **Render (`clubhub-api-prod`)** | `main` | `SUPABASE_ANON_KEY` | Supabase Publishable key |
| **Render (`clubhub-api-prod`)** | `main` | `SUPABASE_SERVICE_ROLE_KEY` | Supabase Secret key (server-side only; never exposed to frontend) |
| **Render (`clubhub-api-prod`)** | `main` | `SUPABASE_REGION=eu-central-1` | KVKK EU region metadata |
| **Vercel (Frontend Prod)** | `main` | `VITE_API_BASE_URL` | `https://<render-prod-service>.onrender.com/api` |
| **Vercel (Frontend Prod)** | `main` | `VITE_SUPABASE_URL` | Supabase EU project URL |
| **Vercel (Frontend Prod)** | `main` | `VITE_SUPABASE_ANON_KEY` | Supabase Publishable key only |

---

## 2. Automated Pre-Cutover Verification

Run before promoting `dev` to `main`:

```bash
cd backend
npm run prod:check
```

Verifies HTTPS/SSL, EU KVKK region (`eu-central-1`), live Supabase connectivity, all 7 tables, and free-tier row counts (`R-08`).

---

## 3. Full Schema + Seed Backup Dump (`Risk R-08`)

A clean, single-file restore backup (all 7 tables, RLS policies, KVKK erasure function, and 5 sample clubs — containing **zero personal user PII**) is stored at:

- `database/backup/clubhub_full_backup.sql`

To restore onto a fresh Supabase project or local PostgreSQL fallback (10-minute defense recovery):

```bash
psql "$DATABASE_URL" -f database/backup/clubhub_full_backup.sql
```
