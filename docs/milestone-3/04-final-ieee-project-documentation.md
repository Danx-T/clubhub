# ClubHub (`CLUBHUB-001`) — Final Software Project Documentation (IEEE Consolidated Milestone 3 Package)

| Document Control Field | Value |
| --- | --- |
| **Project Name & ID** | ClubHub: Survey, Membership and Participation Management Platform for Student Clubs (`CLUBHUB-001`) |
| **Course & Institution** | SEN4100 — Software Project Management, Department of Software Engineering, Haliç University |
| **Project Sponsor / Instructor** | Asst. Prof. M. Fatih Mintaş |
| **Project Team (Squad)** | **Danyal TUNÇ** (`23091390009`, PM / Dev & Tester — `DT`)<br>**Devran DUMAN** (`22092090021`, BA / Dev & Tester — `DD`)<br>**Muhammed Taha ŞEN** (`22092090030`, Lead Dev & Tester — `MT`) |
| **WBS Work Package** | `6.2.1` — Final Project Documentation (IEEE Format) & Team Oral Defense (Milestone 3) |
| **Document Standards Alignment** | IEEE Std 1058 (SPMP) • IEEE Std 830 (SRS) • IEEE Std 1016 (SDD) • IEEE Std 829 (Test Docs) |
| **Release Baseline** | **Version `1.0` (Production MVP)** — Final Consolidation Date: `2026-12-16` |
| **Live Production Deployment** | Web App (Vercel): https://clubhub-zeta.vercel.app<br>REST API (Render EU): https://clubhub-api-prod-qgfz.onrender.com<br>Database & Auth (Supabase EU): `eu-central-1` (Frankfurt, KVKK Compliant) |
| **Source Repository & Board** | GitHub: https://github.com/Danx-T/clubhub (Release: **`v1.0`**)<br>Scrum Board (Public, `17/17 Done`): https://github.com/users/Danx-T/projects/2 |

---

## Table of Contents

1. [Executive Summary & Project Initiation (Milestone 1)](#1-executive-summary--project-initiation-milestone-1)
2. [Project Management Plan & Planning Baseline (Milestone 2)](#2-project-management-plan--planning-baseline-milestone-2)
3. [Software Requirements Specification Summary (IEEE 830)](#3-software-requirements-specification-summary-ieee-830)
4. [System Architecture & Software Design Description (IEEE 1016)](#4-system-architecture--software-design-description-ieee-1016)
5. [Software Verification, RBAC Security & Live Pilot Validation (IEEE 829)](#5-software-verification-rbac-security--live-pilot-validation-ieee-829)
6. [Deployment, Operations, End-User Guide & Fallback Resilience](#6-deployment-operations-end-user-guide--fallback-resilience)
7. [Software Configuration Management (SCM) Audit & Final EVM Closure](#7-software-configuration-management-scm-audit--final-evm-closure)
8. [Final Acceptance Criteria Summary (`AC1`–`AC8`), Lessons Learned & v2.0 Roadmap](#8-final-acceptance-criteria-summary-ac1ac8-lessons-learned--v20-roadmap)
9. [Master Artifact Traceability Appendix](#9-master-artifact-traceability-appendix)

---

## 1. Executive Summary & Project Initiation (Milestone 1)

### 1.1 Problem Statement & Objectives
University student clubs routinely coordinate membership applications, student feedback surveys, event registrations, and attendance records across disconnected channels (spreadsheets, ad-hoc web forms, and messaging groups). This fragmentation causes duplicate entries, poor visibility for Student Affairs (SKS) staff, time-consuming reporting, and weak personal data protection under **KVKK** (Turkish Personal Data Protection Law No. 6698).

**ClubHub (`CLUBHUB-001`)** resolves this problem by providing a unified, zero-cost, responsive web application engineered for three distinct campus roles — **Student (`student`)**, **Club Board Member (`board_member`)**, and **SKS Staff (`staff`)** — delivered within a fixed **13-week (65 working-day), 180 person-hour, 0 TRY cash budget** academic cycle.

### 1.2 Stakeholder & TELOS Feasibility Baseline
During Initiation (`WBS 1.1.1`, Milestone 1), the team completed a 9-stakeholder analysis (Sponsor/Instructor, SKS Staff, Club Board Officers, Students, University IT/KVKK Reviewer, Development Squad, Academic Advisors, Non-Member Campus Visitors, and Cloud Free-Tier Providers) mapped on a Power-Interest Grid, alongside a **TELOS Feasibility Study**:
- **Technical:** Proven modern JavaScript stack (`React 18 + Vite`, `Node.js + Express ESM`, `Supabase PostgreSQL + Auth`) with zero custom cryptography (`Risk R-09`).
- **Economic:** **`0 TRY`** direct out-of-pocket cost using free tiers of GitHub, Supabase EU, Render, and Vercel.
- **Legal (KVKK):** Strict data minimization (`full_name`, `email`, `role`, `kvkk_consent`), explicit consent modal at signup, EU region hosting (`eu-central-1`), anonymous survey isolation, and self-service permanent account deletion (`AC7`).
- **Operational:** Browser-only responsive web UI supporting desktop and `375×812` mobile devices without native app installs.
- **Schedule:** 65 working days organized into Initiation (Weeks 1–4), four non-overlapping 2-week Scrum sprints (Weeks 5–12), and Milestone 3 Closure (Week 13).

### 1.3 Approved Product Scope (§4.1) & Explicit Scope Exclusions (§4.5)
- **6 In-Scope MVP Modules:** (1) Authentication, 3-Role RBAC & KVKK Compliance (`3.2.1`), (2) Club Management (`4.1.1`), (3) Club Membership Lifecycle (`4.1.2`), (4) Survey Engine — MCQ/Rating/Short-Text JSONB, anonymity mode & 1-time lock (`4.2.1`), (5) Events & Attendance Checklist (`4.3.1`), (6) Live Summary Reports & Excel UTF-8 BOM CSV Export (`4.4.1`).
- **8 Explicit Scope Exclusions Enforced (Zero Scope Creep — `Risk R-03`):**
  1. Multi-step event approval workflow (boards publish events directly)
  2. Paid event tickets or membership fee payment gateways
  3. Native iOS / Android mobile applications
  4. University OBS / SSO single sign-on integration
  5. Campus venue or room reservation management
  6. Automated Email / SMS notification systems
  7. Heavy Business Intelligence (BI) analytics chart dashboards
  8. Social features (real-time chat, direct messaging, or comments)

---

## 2. Project Management Plan & Planning Baseline (Milestone 2)

### 2.1 Work Breakdown Structure (100% Rule & 8/80 Rule)
All product and project deliverables were decomposed into **6 Level-2 Control Accounts**, **14 Deliverables**, and **17 Leaf Work Packages** (`1.1.1`–`6.2.1`), each sized strictly between **9h and 15h** (zero 8/80 violations):

| Control Account | Work Packages | Planned Effort | Share | Story Points | Status |
| --- | --- | ---: | ---: | ---: | :---: |
| **1.0 Project Management** | `1.1.1`, `1.1.2`, `1.2.1` | 31.0h | 17.2% | 13 SP | Complete |
| **2.0 Requirements & Design** | `2.1.1`, `2.2.1`, `2.2.2` | 32.0h | 17.8% | 15 SP | Complete |
| **3.0 Core Infrastructure** | `3.1.1`, `3.2.1` | 24.0h | 13.3% | 13 SP | Complete |
| **4.0 Core MVP Modules** | `4.1.1`, `4.1.2`, `4.2.1`, `4.3.1`, `4.4.1` | 48.0h | 26.7% | 26 SP | Complete |
| **5.0 QA & Pilot Testing** | `5.1.1`, `5.2.1` | 21.0h | 11.7% | 13 SP | Complete |
| **6.0 Deployment & Closure** | `6.1.1`, `6.2.1` | 24.0h | 13.3% | 8 SP | Complete |
| **TOTAL BASELINE** | **17 Work Packages** | **180.0h** | **100.0%** | **88 SP** | **100%** |

### 2.2 Multi-Method Effort & Size Estimation vs. Delivered Codebase
1. **Agile Planning Poker:** `88 Story Points` anchored to `4.1.1` (`3 SP / 9h`), paced at **16.2 SP average velocity** per 2-week sprint across Sprints 1–4.
2. **Albrecht Function Point Analysis:** `161 UFP` across 29 functional components (`12 EI = 48`, `4 EO = 21`, `5 EQ = 18`, `7 ILF = 69`, `1 EIF = 5`), `ΣFi = 34` → `VAF = 0.99` → **`159.39 Adjusted FP`** (estimated core custom logic ≈ `3.19 KLOC`).
3. **Basic COCOMO (Organic Mode) Reconciliation:** Traditional bespoke COCOMO predicted `8.11 Person-Months` (`~1,297h`), highlighting `Risk R-02`. By leveraging Supabase BaaS (Auth, PostgreSQL, RLS), React 18, and Express middleware, the squad delivered the complete 6-module production codebase (**`8,282` total lines** across `backend/src` `3,490` lines including automated QA/smoke suites, `frontend/src` `4,302` lines JSX/CSS, and `database/*.sql` `490` lines) within the **180-hour** baseline without consuming the **18.0h (10%)** contingency reserve.

### 2.3 PERT/CPM Schedule & Risk Management Summary
- **Critical Path (13 nodes, Slack = 0):**  
  `1.1.1 → 2.1.1 → 2.2.1 → 3.2.1 → 4.1.1 → 4.1.2 → [4.2.1 ∥ 4.3.1] → 4.4.1 → 5.1.1 → 6.1.1 → 5.2.1 → 6.2.1`
- **Minimum Schedule Duration:** **65 working days (13.0 weeks)** (`σ_CP = 3.02 days`). All 3 formal course milestones (**M1 Week 4**, **M2 Week 7**, **M3 Week 13**) and 4 internal sprint gates (**Wks 6, 8, 10, 12**) were met on schedule.
- **Risk Management (`R-01`–`R-10`):** All 10 risks (`4 Red`, `4 Yellow`, `2 Green`) were proactively mitigated, avoided, or closed. In particular, `R-04` (KVKK), `R-06` (RBAC), and `R-08` (free-tier cloud availability) were backed by executable scripts (`testRbacSecurity.js`, `testAcceptance6Modules.js`, `checkProdReadiness.js`) and a tested 10-minute local fallback playbook (`02-local-demo-fallback-guide.md`).

---

## 3. Software Requirements Specification Summary (IEEE 830)

### 3.1 Functional Requirements Coverage (`US-101`–`US-602`)

| Module | User Story IDs | Core Verified Capabilities |
| --- | --- | --- |
| **1. Auth, RBAC & KVKK** | `US-101`–`US-104` | Email/password registration requiring explicit KVKK consent modal; JWT login; strict 3-role RBAC enforcement; self-service permanent PII deletion (`DELETE /api/auth/account`). |
| **2. Club Management** | `US-201`–`US-203` | Public/student club directory with activity areas & search; SKS staff CRUD for club profiles (activate/deactivate); staff assignment/revocation of club board members. |
| **3. Membership Lifecycle** | `US-301`–`US-303` | Student 1-click club application; duplicate application guard (`409`); board approve/reject queue; automatic `joined_at` timestamping; member deactivation preserving history. |
| **4. Survey Engine** | `US-401`–`US-403` | Dynamic builder supporting `mcq`, `rating` (`1–5`), and `short_text` questions stored in JSONB; `is_anonymous` toggle; draft/publish/close lifecycle; DB-enforced 1-response lock; aggregated summaries stripping identity and microsecond timestamps when anonymous. |
| **5. Events & Attendance** | `US-501`–`US-503` | Direct board event creation/editing; student `?q=` search & 1-click registration/cancellation with live attendee count sync; board post-event attendance checklist marking. |
| **6. Reports & CSV Export** | `US-601`–`US-602` | Club-scoped live summaries for boards; cross-club overview & per-club drilldown for SKS staff; Excel-ready UTF-8 BOM (`0xEF 0xBB 0xBF`) CSV member roster export preserving Turkish characters (`ç, ğ, ı, İ, ö, ş, ü`). |

### 3.2 Three-Role Access Control Matrix (`AC5`)

| Capability / Endpoint Group | `student` | `board_member` (Own Club) | `board_member` (Other Club) | `staff` (SKS) |
| --- | :---: | :---: | :---: | :---: |
| Browse active clubs, apply, register for events, submit survey once | Allowed | Allowed | Allowed | Allowed (read) |
| Self-service KVKK account settings & permanent deletion | Allowed | Allowed | Allowed | Allowed |
| Approve/reject/deactivate club members | `403` | Allowed | `403` | `403` |
| Create/publish surveys, view survey summaries | `403` | Allowed | `403` | Summary read |
| Create/edit events, mark attendance checklist | `403` | Allowed | `403` | `403` |
| Club summary report & UTF-8 BOM CSV member export | `403` | Allowed | `403` | Allowed (all clubs) |
| Create/edit/deactivate clubs, assign/revoke board officers, SKS overview | `403` | `403` | `403` | Allowed |

---

## 4. System Architecture & Software Design Description (IEEE 1016)

### 4.1 High-Level 3-Tier Cloud Architecture

```mermaid
flowchart LR
    Client["Web Browser (Desktop & 375x812 Mobile)<br/>React 18 + Vite SPA<br/>Hosted on Vercel HTTPS"]
    API["Node.js + Express ESM REST API<br/>Helmet, CORS, Auth/RBAC Middleware<br/>Hosted on Render EU (Frankfurt)"]
    SupaAuth["Supabase Managed Auth<br/>JWT Issuance & Verification"]
    SupaDB["Supabase PostgreSQL 15<br/>EU Central (eu-central-1)<br/>7 Tables + RLS + KVKK RPC"]

    Client -->|"HTTPS JSON + Bearer JWT"| API
    API -->|"Token Verification"| SupaAuth
    API -->|"Service/User Queries + RLS"| SupaDB
```

### 4.2 Database Design — 7 Normalized PostgreSQL Tables (`database/001_initial_schema.sql`)
1. **`public.users`** — Extends `auth.users(id)` (`ON DELETE CASCADE`) with minimized KVKK fields: `full_name`, `email`, `role` (`student` / `board_member` / `staff`), `board_club_id`, `kvkk_consent`, `kvkk_consent_at`.
2. **`public.clubs`** — `name` (unique), `description`, `activity_areas` (`TEXT[]`), `is_active`, `created_by`.
3. **`public.memberships`** — `(club_id, user_id)` unique constraint, `status` (`pending` / `active` / `rejected` / `inactive`), `applied_at`, `joined_at`, `reviewed_by`.
4. **`public.surveys`** — `club_id`, `title`, `description`, `is_anonymous`, `status` (`draft` / `published` / `closed`), flexible `questions` (`JSONB`), `published_at`.
5. **`public.survey_responses`** — `UNIQUE (survey_id, user_id)` enforcing strict single-response integrity at the database engine layer, `answers` (`JSONB`), `submitted_at`.
6. **`public.events`** — `club_id`, `title`, `event_date`, `event_time`, `location`, `description`, `created_by`.
7. **`public.event_registrations`** — `UNIQUE (event_id, user_id)`, `registered_at`, `attended` (`BOOLEAN`), `marked_by`, `marked_at`.

### 4.3 Security & KVKK Privacy Design (`database/002_rls_and_kvkk.sql`)
- **Defense in Depth:** Server-side Express middleware (`authenticate`, `requireRole`, `requireClubAccess`) paired with PostgreSQL Row-Level Security (RLS) policies on all 7 tables.
- **KVKK Erasure Function:** `public.erase_user_personal_data(target_user_id UUID)` cleanly removes personal rows and cascades deletion through Supabase Auth (`auth.admin.deleteUser`), verifying post-deletion login yields `HTTP 401`.
- **Anonymous Survey Hardening:** When `is_anonymous = true`, `computeSurveySummary()` omits `user_id`, `full_name`, `email`, and microsecond `submitted_at` timestamps from aggregated API responses so individual respondents cannot be re-identified by timing correlation.

### 4.4 Backend REST API & Frontend Route Architecture
- **Express Routers (`backend/src/routes/`):** `/api/health`, `/api/auth`, `/api/clubs`, `/api/memberships`, `/api/surveys`, `/api/events`, `/api/reports` (including `/api/reports/members/csv` exposing `Content-Disposition` via CORS).
- **React SPA Routes (`frontend/src/pages/`):** `/login`, `/signup`, `/` (role-tailored home shortcuts), `/clubs`, `/memberships`, `/surveys`, `/events`, `/my-registrations`, `/account`, `/board/members`, `/board/surveys`, `/board/events`, `/reports`, `/staff/clubs`, guarded by `ProtectedRoute` and responsive role-filtered `Navbar`.

---

## 5. Software Verification, Quality Profile, RBAC Security & Live Pilot Validation (IEEE 829)

### 5.0 Quality Assurance Policy, ISO/IEC 25010 Profile, Quantitative Metrics & Technical Debt (Week 7)

#### Written Definition of Done (DoD) Policy
No WBS work package or pull request is marked `Done` (or awarded `100%` EV under the `0/100 Rule`) unless it satisfies all five team gates:
1. Code passes GitHub Actions CI (`Backend Install & Syntax Check` + `Frontend Install & Production Build`) on Node.js 20.
2. Changes enter `dev` and `main` strictly via Pull Request under active GitHub Branch Protection (zero direct pushes, zero force pushes).
3. Automated functional, RBAC, or smoke verification relevant to the module passes with zero open critical/blocking defects (`AC6`).
4. KVKK privacy constraints (`eu-central-1`, minimal PII, consent/deletion or anonymity isolation) are preserved (`AC7`).
5. Traceable documentation and GitHub Projects Board #2 status (`Done`) are updated.

#### ISO/IEC 25010 Quality Profile (Top 3 Prioritized Characteristics & Measurable NFR Test Cases)

| Priority & ISO/IEC 25010 Attribute | Sub-Characteristics Targeted | Measurable NFR Target | Verified Test Case & Live Result |
| :---: | --- | --- | --- |
| **1. Security** | Confidentiality, Integrity, Accountability | `0` unauthorized `HTTP 200` responses across 3 roles; `0` PII leaked in anonymous surveys; `0` secrets in Git | `npm run test:rbac` (**`22/22 PASS`**), `DELETE /api/auth/account` (`post-delete login → 401`), anonymous summary PII count = **`0`**, Git `.env` history = **`0`**. |
| **2. Usability** | Learnability, Operability, Accessibility | Survey creation `< 300s` (`AC2`); Event registration `< 60s` (`AC3`); Satisfaction `≥ 80%` (`AC4`); `0` horizontal overflow at `375×812` | Live HTTPS pilot trials: **`AC2 = 84.14s`**, **`AC3 = 10.3s`**, **`AC4 = 9/9 (100%)` / `4.46 / 5`**, Chrome `375px` `scrollWidth === 375`. |
| **3. Functional Suitability & Reliability** | Completeness, Correctness, Recoverability | `100%` must-have stories pass (`AC1`); Turkish Excel CSV integrity; Disaster Recovery `RTO ≤ 10 min` (`R-08`) | `npm run test:acceptance` (**`17/17 PASS`** incl. UTF-8 BOM `0xEF 0xBB 0xBF`), `5/5` remote Render smoke (`200 OK`, `version: 1.0.0`), clean `553`-line UTF-8 restore dump + fallback playbook. |

#### Quantitative Quality Metrics (`Defect Density` & `Defect Removal Efficiency`)
- **Confirmed Pre-Closure Technical Defects Resolved (`E`):** `7` total (`DEF-01`–`DEF-05` caught during Sprint 4 QA `5.1.1` + `2` cutover/PCA defects: Vercel `VITE_API_BASE_URL` *Sensitive* misconfiguration and PowerShell UTF-8 mojibake in `clubhub_full_backup.sql`), plus `8` non-defect pilot UX enhancements shipped in `#49`–`#50`.
- **Escaped Critical Defects Post-`v1.0` Closure (`D`):** `0` *(within the course evaluation window; long-term post-course production warranty is outside course scope)*.
- **Defect Density (`DD`):** `7 / 159.39 Adjusted FP = 0.044 confirmed defects / FP` (`0.85 defects / KLOC` across `8.28 KLOC`).
- **Defect Removal Efficiency (`DRE`):** `DRE = E / (E + D) × 100% = 7 / (7 + 0) × 100% = 100.0%` prior to final M3 delivery (`AC6`).

#### Technical Debt Register — Martin Fowler Quadrant (Tracked via GitHub `tech-debt` Label)

| ID & GitHub Issue | Fowler Quadrant | Deliberate Trade-Off Description | Current Mitigation & v2.0 Paydown Plan |
| :---: | :---: | --- | --- |
| **`TD-01`** (`#43`) | **Prudent & Deliberate** | Render free tier sleeps after 15 min idle (~20–40s cold-start) to preserve the `0 TRY` cash budget (`Charter §3.8`). | Pre-demo `/api/health` warm-up + User Guide note + 10-min fallback guide; paydown via always-on university hosting in v2.0. |
| **`TD-02`** (`#44`) | **Prudent & Deliberate** | Self-service email password reset & automated emails excluded per Scope §4.5 (`Risk R-03`) to fit 180h. | Admin password update via Supabase Admin API; paydown via university SMTP + `resetPasswordForEmail()` in v2.0. |
| **`TD-03`** (`#45`) | **Prudent & Deliberate** | QA effort prioritized high-realism API security & E2E verification (`65/65`) over isolated frontend/backend unit test suites. | Continuous GitHub Actions CI (`50/50`) + automated E2E/RBAC scripts; paydown via Vitest/Supertest (`≥70%` branch coverage) + ESLint gate in v2.0. |

### 5.1 Automated & Interactive QA Verification Results (`WBS 5.1.1`)
All verification suites executed cleanly against the live Supabase EU database with **100% pass rate** and **zero open critical/blocking defects** (detailed in [functional-and-rbac-test-report.md](../testing/functional-and-rbac-test-report.md)):

| Verification Suite | Scope / Command | Passed / Total | Criteria Verified |
| --- | --- | :---: | --- |
| Schema, RLS & KVKK RPC Check | `npm run db:verify` | `8 / 8` | `AC5`, `AC7` |
| Membership State Machine E2E | `npm run test:membership` | `6 / 6` | `AC1` (`US-301`–`US-303`) |
| 3-Role RBAC Negative Security Suite | `npm run test:rbac` | `22 / 22` | `AC5`, `Risk R-06` |
| 6-Module E2E Acceptance & KVKK Audit | `npm run test:acceptance` | `17 / 17` | `AC1`, `AC7` |
| Chrome Desktop & Mobile (`375×812`) QA | Live interactive browser audit | `6 / 6` | `AC1`, `AC5`, `AC7` |
| Vite Production Bundle Check | `cd frontend && npm run build` | `1 / 1` | `AC6` |
| Remote Production HTTPS Smoke Suite | `npm run smoke:test` (Render EU) | `5 / 5` | `6.1.1`, `AC6` |
| **TOTAL VERIFICATION CASES** | **Automated + Browser QA + Prod Smoke** | **`65 / 65` (`100%`)** | **`AC1`, `AC5`, `AC6`, `AC7` PASS** |

All 5 minor/medium defects identified during QA (`DEF-01` inactive club access guard, `DEF-02` UUID query validation, `DEF-03` missing favicon `404`, `DEF-04` `/account` markup & mixed EN/TR copy, `DEF-05` input `id`/`name` & React Router v7 flags) were fixed, re-verified (`0` console errors / `0` warnings), and closed prior to production cutover.

### 5.2 Live Production Controlled Synthetic Pilot Usability Trials (`WBS 5.2.1`)
> **Transparency Note on Pilot Methodology:** To uphold strict KVKK privacy (`AC7`) and avoid fabricating external university endorsements, Week 12 usability validation (`5.2.1`) was conducted as **9 controlled synthetic pilot simulations directly on the deployed HTTPS production application** (`https://clubhub-zeta.vercel.app`) using dedicated non-personal demo accounts (`sks.pilot@clubhub.demo`, `board.yazilim/robotik/fotograf@clubhub.demo`, `ogrenci1..5@clubhub.demo` — zero real student PII) across desktop and `375×812` mobile Chrome sessions.

| KPI Criterion | Target (Scope §4.4) | Observed Live Production Result | Status |
| --- | --- | --- | :---: |
| **`AC2` Survey Creation Speed** | `< 300s` (`< 5 min`, `≥ 3` boards) | **Mean: `84.14s`** (`BM-1: 94.32s`, `BM-2: 69.17s`, `BM-3: 88.94s` — **3.56× faster**) | **PASS** |
| **`AC3` Event Registration Speed** | `< 60s` (`< 1 min`, `≥ 5` students) | **Mean: `10.3s`** (`ST-1..5: 8.5s–12.2s`, incl. `375×812` mobile — **5.8× faster**) | **PASS** |
| **`AC4` Usability Satisfaction** | `≥ 80%` satisfactory (`≥ 4/5`) | **`9 / 9` (`100%`) satisfactory** — Mean **`4.46 / 5`** (`4.0`–`5.0`) | **PASS** |
| **`AC5` & `AC7` Live Checks** | Role isolation & anonymity | Student blocked (`403`) on `/board/events` & `/reports`; anonymous summaries leaked **0** PII | **PASS** |

**Pilot-Driven Refinements Deployed to Production (`Commits #49–#50`, `PR #36–#37`):**
- **Backend (`#49`):** CORS `maxAge: 86400` and `exposedHeaders: ['Content-Disposition']`, full Turkish API message localization, anonymous `short_text` timestamp stripping, managed `club` metadata on board routes, and `?q=` event text search.
- **Frontend (`#50`):** Single-row board desktop navbar, Turkish status pills (`Yayında`/`Taslak`/`Kapalı`) on `/reports`, SKS `Anket` count column, `375px` mobile modal footer stacking, automatic `401` expired-session redirect, role-tailored `/` shortcuts, Turkish `DD.MM.YYYY` dates, and MCQ placeholder ergonomics.

---

## 6. Deployment, Operations, End-User Guide & Fallback Resilience

- **Production Infrastructure (`WBS 6.1.1`):**
  - Managed HTTPS/TLS certificates auto-provisioned by Vercel (`clubhub-zeta.vercel.app`) and Render EU (`clubhub-api-prod-qgfz.onrender.com`), avoiding manual SSL administration (`Risk R-09`).
  - Zero secrets committed to Git; runtime configuration isolated strictly to platform environment variables (`docs/deployment/production-release-checklist.md`) and validated via `npm run prod:check`.
- **End-User Guide:** Concise Turkish onboarding handbook for Students, Club Board Members, and SKS Staff delivered at [clubhub-end-user-guide.md](../user-guide/clubhub-end-user-guide.md).
- **Defense-Day Fallback Resilience (`Risk R-08`):** A single-file, zero-PII PostgreSQL restore dump ([clubhub_full_backup.sql](../../database/backup/clubhub_full_backup.sql), `553` lines, `22,342` bytes, clean UTF-8) paired with a tiered 2/8/10-minute recovery playbook ([02-local-demo-fallback-guide.md](02-local-demo-fallback-guide.md)) guarantees continuity even if cloud free tiers pause or campus Wi-Fi fails.

---

## 7. Software Configuration Management (SCM) Audit & Final EVM Closure

### 7.1 Git SCM Audit Highlights ([01-git-scm-audit-report.md](01-git-scm-audit-report.md))
- **Branching Discipline & Protection:** Clean `topic → dev → main → v1.0` promotion model across 17 WBS topic branches and **25 merged Pull Requests** (`#18`–`#42`), with active GitHub Branch Protection (`pr_required: true`, required CI checks, force-push & deletion blocked) on both `main` and `dev`.
- **Balanced 3-Member Commit History:** **56 planned WBS commits** (`Danx-T: 19 [33.9%]`, `devrandumann: 18 [32.1%]`, `mtahasen: 19 [33.9%]`) plus 1 post-audit PCA polish commit (`PR #41/#42`), aligning directly with the equal `60h/60h/60h` effort split.
- **CI/CD, FCA/PCA & Hygiene:** **50 / 50 (`100%`)** GitHub Actions CI runs (`ClubHub CI & Staging Check`: Node 20 backend syntax check + Vite production build) succeeded; both **Functional Configuration Audit (FCA)** and **Physical Configuration Audit (PCA)** passed; **0** `.env` or secret files exist anywhere in Git history; **17 / 17** WBS packages closed & marked `Done` on **Public** GitHub Projects Board #2; `v1.0` Release Notes published with Known Limitations.

### 7.2 Final 13-Week EVM, CCB & Formal Closure Summary ([03-final-evm-and-closure-report.md](03-final-evm-and-closure-report.md))
- **Final EVM Metrics (`0/100 Rule`, Gate 6 — Week 13 / Day 65):** `BAC = PV = EV = AC = 180.0h` (`88 / 88 SP`), `SV = 0.0h`, `CV = 0.0h`, **`SPI = 1.00`**, **`CPI = 1.00`**, `EAC = 180.0h`, **`ETC = 0.0h`**, `VAC = 0.0h`, `TCPI_BAC = 1.00` across Gates 1–5 (`Done` at Gate 6).
- **Budget & Contingency:** **`0 TRY`** direct cash cost; **`0.0h / 18.0h`** contingency reserve consumed; all 3 squad members stayed within the `≤ 6.0h/week` cap (`DT: 60.0h`, `DD: 60.0h`, `MT: 60.0h`).
- **Change Control & Corrective Actions (`ccb-change-log.md`):** **3 formal CRs** evaluated (`CR-01` CORS/env & `CR-02` KVKK timestamp hardening **Approved** with `0.0h` BAC impact; `CR-03` event approvals/email/password reset **Rejected/Deferred to v2.0**), paired with **3 documented Corrective Actions** (`CA-01`–`CA-03`), **Residual/Secondary Risk Analysis**, **4-Domain Operational Readiness Review (ORR)**, and **Closure by Extinction** across Technical, Financial, and Administrative dimensions.

---

## 8. Final Acceptance Criteria Summary (`AC1`–`AC8`), Lessons Learned & v2.0 Roadmap

### 8.1 Acceptance Criteria Verification Matrix (`Scope §4.4`)

| ID | Criterion | Verification Evidence | Final Verdict |
| :---: | --- | --- | :---: |
| **`AC1`** | 100% must-have user stories pass | `17/17` E2E acceptance (`testAcceptance6Modules.js`), `6/6` membership flow, `6/6` Chrome QA across all 6 modules | **PASS** |
| **`AC2`** | Survey creation `< 5 min` (`≥ 3` boards) | Live HTTPS pilot trials: `94.32s`, `69.17s`, `88.94s` → **Mean `84.14s`** (`< 300s`) | **PASS** |
| **`AC3`** | Event registration `< 1 min` (`≥ 5` students) | Live HTTPS pilot trials: `12.0s`, `8.5s`, `9.4s`, `12.2s`, `9.2s` → **Mean `10.3s`** (`< 60s`) | **PASS** |
| **`AC4`** | `≥ 80%` pilot tester satisfaction | Live HTTPS pilot sessions: **`9 / 9` (`100%`) satisfactory**, mean **`4.46 / 5`** | **PASS** |
| **`AC5`** | 3-role RBAC isolation | `22/22` live negative RBAC tests (`testRbacSecurity.js`) + live browser `403` verification | **PASS** |
| **`AC6`** | 0 open critical / blocking defects | `DEF-01`–`DEF-05` closed; `DRE = 100%`; `65/65` QA & smoke checks green; `50/50` CI builds green | **PASS** |
| **`AC7`** | KVKK data minimization, consent & deletion | EU `eu-central-1` DB, 4-field user PII minimum, explicit consent modal, verified `DELETE /api/auth/account`, zero PII in anonymous summaries | **PASS** |
| **`AC8`** | M1 (W4), M2 (W7), M3 + Defense (W13) on time | M1, M2, and consolidated M3 IEEE package + `v1.0` production release delivered on schedule | **PASS** |

### 8.2 Blameless Post-Mortem & Organizational Learning (Mandatory Week 10 Closure Section)

Following the SEN4100 Week 10 Blameless Post-Mortem framework, the squad reviewed the objective timeline, baseline vs. actual performance, quality/risk outcomes, and systemic process lessons:

#### 1. Baseline vs. Actual Comparison
- **Timeline & Effort:** Planned `65 working days / 180.0h / 88 SP` → Delivered **`65 working days / 180.0h / 88 SP`** (`SPI = 1.00`, `CPI = 1.00`, `0.0h / 18.0h` contingency reserve consumed, `0 TRY` cash spent).
- **Scope & Change Control:** All 6 MVP modules (`17/17` WBS) delivered with `0` scope creep; `CR-01` & `CR-02` approved with `0h` BAC impact, and `CR-03` (event approvals / email / password reset) formally deferred to v2.0.
- **Code Size Calibration (OPA Update):** Function Point gearing estimated `3.19 KLOC` for core logic; actual full repository reached `8.28 KLOC` when including automated QA/RBAC/smoke verification scripts (`~1.2 KLOC`) and responsive CSS styling. Future team estimates should explicitly separate verification harness LOC from application LOC.

#### 2. Quality, Technical Debt & Risk Summary
- **Verification:** `65/65` automated QA, 3-role RBAC (`22/22`), E2E (`17/17`), browser QA (`6/6`), and remote smoke (`5/5`) checks passed; `50/50` GitHub Actions CI runs green; `DD = 0.044 defects/FP`, `DRE = 100%` pre-closure.
- **Known Limitations (`tech-debt` Issues `#43`–`#45`):** Render 15-min free-tier cold-start (`TD-01`), admin-assisted password resets while SMTP is deferred per §4.5 (`TD-02`), and expanding isolated unit tests (`TD-03`).
- **Top Risks Outcome:** All 4 Red risks (`R-01` exams, `R-02` COCOMO gap, `R-03` scope creep, `R-04` KVKK) and 4 Yellow risks (`R-05` pilot, `R-06` RBAC, `R-07` learning curve, `R-08` free-tier availability) closed or mitigated with explicit residual/secondary risk tracking.

#### 3. Three Concrete Honest Takeaways (Keep • Bottleneck & 5 Whys • Do Differently)
1. **What Worked Well (Keep):** Early Week 4 CI/CD (`3.1.1`), pairing server-side Express RBAC middleware with PostgreSQL RLS + DB unique constraints (`AC5`), and strictly enforcing §4.5 exclusions via the CCB enabled a 3-student team to ship a live HTTPS 6-module MVP inside 180h.
2. **What Bottleneck Slowed the Squad Down (5 Whys Root-Cause Analysis):**
   - *Incident A — Live Production `Failed to fetch` on Vercel (`6.1.1`):* Signup failed immediately after initial deploy because `VITE_API_BASE_URL` had been saved as a *Sensitive* Vercel variable (blocked from client-side Vite build exposure). **Root Cause:** Production env-var checklist verified variable *names* but did not initially specify Vercel *Config vs. Sensitive* visibility mode.
   - *Incident B — SQL Backup UTF-8 Mojibake Caught in PCA Audit (`PR #41`):* `database/backup/clubhub_full_backup.sql` initially contained double-encoded Turkish club names because PowerShell 5.1's default ANSI encoding was used to concatenate UTF-8 SQL scripts. **Root Cause:** Backup generation lacked an automated UTF-8 script and automated restore/encoding check in CI.
3. **What We Would Do Differently on Our Next Project (Concrete Process Assets):**
   - Generate SQL backup bundles strictly through a cross-platform UTF-8 Node.js script and run an automated Docker PostgreSQL restore test inside GitHub Actions CI (`Week 8 GitLab lesson`: *"An untested backup is an assumption, not a baseline"*).
   - Enable GitHub Branch Protection (`main` + `dev`) and Public Project Board visibility on Day 1 of Week 4 rather than waiting for final audit verification.
   - Add Vitest/Supertest unit coverage and ESLint static analysis checks to the CI workflow from Sprint 1 (`TD-03`).

### 8.3 Deferred Post-Course v2.0 Backlog
Items explicitly deferred under Scope §4.5 / Risk `R-03` for future university adoption:
- University OBS / OAuth2 SSO integration & automated student verification
- Optional SKS event approval workflow and campus room/venue reservation calendar
- Automated email/push notifications for event reminders and membership decisions
- Interactive historical participation trend charts for annual SKS reporting

---

## 9. Master Artifact Traceability Appendix

| Phase / WBS | Artifact Path | Purpose |
| --- | --- | --- |
| `1.1.1` (M1) | `docs/milestone-1/01-concept-proposal.md` – `05-telos-feasibility.md` | Concept, Stakeholder Register, Charter, Scope Statement & TELOS |
| `2.1.1` | `docs/requirements/user-stories.md`, `product-backlog.md`, `github-projects-guide.md` | User Stories (`US-101`–`US-602`), Backlog & Scrum Board Setup |
| `1.1.2` (M2) | `docs/milestone-2/01-wbs-and-dictionary.md` – `04-risk-register.md` | 17-WP WBS, FP/COCOMO, PERT/CPM/Gantt & 10-Item Risk Register |
| `2.2.1` | `database/001_initial_schema.sql`, `002_rls_and_kvkk.sql`, `docs/database/erd-diagram.md`, `kvkk-data-map-and-rls.md` | 7-Table SQL Schema, RLS Policies, ERD & KVKK Privacy Map |
| `2.2.2` | `docs/ui-design/wireframes-all-6-modules.md`, `react-page-map-and-components.md` | Desktop/Mobile Wireframes & React Architecture Map |
| `1.2.1` | `docs/governance/sprint-reviews.md`, `ccb-change-log.md`, `evm-tracking-log.md` | Sprint 1–4 Reviews, CCB Log & 6-Gate EVM Log |
| `5.1.1` | `docs/testing/functional-and-rbac-test-report.md` | 60-Case Functional, 3-Role RBAC & KVKK QA Report |
| `6.1.1` | `database/backup/clubhub_full_backup.sql`, `docs/deployment/production-release-checklist.md`, `production-smoke-test-log.md`, `docs/user-guide/clubhub-end-user-guide.md` | Zero-PII Backup Dump, Production Cutover, Smoke Log & End-User Guide |
| `5.2.1` | `docs/testing/pilot-usability-report.md` | Live HTTPS Pilot Usability Timings (`AC2`, `AC3`) & Satisfaction (`AC4`) |
| `6.2.1` (M3) | `docs/milestone-3/01-git-scm-audit-report.md` – `06-final-acceptance-checklist-v1.0.md` | Git SCM Audit, Fallback Playbook, Final EVM & Closure, IEEE Consolidation & `v1.0` Acceptance Checklist |
