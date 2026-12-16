# Change Control Board (CCB) Change Log

**Project:** ClubHub (`CLUBHUB-001`)  
**WBS Work Package:** `1.2.1` — Ongoing Sprint Governance & Change Control  
**CCB Members:** Course Instructor / Sponsor (Asst. Prof. M. Fatih Mintaş), Project Manager (`DT`), Lead Developer (`MT`), Business Analyst (`DD`)  
**Governance Standard:** SEN4100 Week 8 Formal Change Control Lifecycle (4-Dimension CCB Impact Evaluation: Scope/Architecture, Schedule/Critical Path, Cost/Effort, Risk/Quality)

---

## 1. Formal Mid-Project Change Request (CR) Register

Per Milestone 1 Charter §3.5 and Week 8 Change Control Governance, mid-project scope, architectural, and operational change candidates were formally evaluated across all four impact dimensions before implementation:

| CR ID | Sprint / Date | Requested By | Change Description | 4-Dimension CCB Impact Evaluation | CCB Decision | Traceability |
| :---: | --- | --- | --- | --- | :---: | --- |
| **`CR-01`** | Sprint 4 (`WBS 6.1.1` / `5.2.1`) | `MT` & `DT` | **Production CORS & Environment Config Alignment:** Reconfigure Vercel `VITE_API_BASE_URL` from *Sensitive* to *Config* (browser-visible public API URL) and update Express CORS (`app.js`) to expose `Content-Disposition` with `maxAge: 86400` so Excel CSV downloads receive server-generated dated filenames (`clubhub-uyeler-YYYY-MM-DD.csv`). | • **Scope/Arch:** `backend/src/app.js` CORS config + Vercel env type (zero schema/API contract break).<br>• **Schedule:** `0d` Critical Path slip.<br>• **Effort/Cost:** `0.0h` added to BAC (`0 TRY`; absorbed inside `5.2.1`).<br>• **Risk/Quality:** Eliminates live `Failed to fetch` outage & fixes CSV download UX. | **Approved** | `Commit #49`, `PR #36`, `PR #37` |
| **`CR-02`** | Sprint 4 (`WBS 5.2.1`) | `DD` & `MT` | **KVKK Timing-Correlation Hardening & Expired-Session `401` Redirect:** Strip microsecond `submitted_at` timestamps from `short_text` entries in `computeSurveySummary()` whenever `is_anonymous === true`, and add automatic `401` redirect to `/login` in `frontend/src/services/api.js`. | • **Scope/Arch:** `surveys.controller.js` + `api.js` (no DB migration required).<br>• **Schedule:** `0d` Critical Path slip.<br>• **Effort/Cost:** `0.0h` added to BAC (absorbed inside `5.2.1` refinement budget).<br>• **Risk/Quality:** Closes subtle KVKK timing-correlation edge case (`AC7`) and prevents stale-session confusion. | **Approved** | `Commits #49–#50`, `PR #36`, `PR #37` |
| **`CR-03`** | Sprints 3–4 (`Risk R-03`) | Club Board / Scope Review | **Out-of-Scope Feature Candidates:** Add multi-step SKS event approval workflow, automated email/SMS notifications, and self-service email password reset (`/reset-password` + custom SMTP server). | • **Scope/Arch:** Violates Milestone 1 Scope §4.5 Exclusions; requires new SMTP vendor, DNS/SPF setup, and workflow state tables.<br>• **Schedule:** Projected `+10–15` working days Critical Path slip past Week 13.<br>• **Effort/Cost:** `+25–35h` overrun exceeding `180h` BAC + potential SMTP costs.<br>• **Risk/Quality:** High Scope Creep (`R-03`) & email deliverability defects. | **Rejected for `v1.0` / Deferred to `v2.0`** | Logged in §2 Wishlist & Issue `#44` (`TD-02`, `tech-debt`) |

*Baseline Summary (Weeks 1–13):* **3 formal CRs evaluated** (`2 Approved` in-scope quality/privacy/deployment refinements with `0.0h` BAC increase; `1 Rejected/Deferred` protecting the 180h MVP Scope Baseline).

---

## 2. Out-of-Scope Requests Deferred to v2.0 Wishlist (Risk `R-03`)

Per Scope §4.5 and Risk `R-03` (Scope Creep Avoidance), the following stakeholder ideas from Week 3 interviews and late-stage reviews were explicitly **excluded** from the 180-hour MVP and logged for post-course v2.0 consideration without modifying active Sprint backlogs:

- Multi-step advisor/SKS event approval workflow
- Campus room / hall / amphitheater booking
- Email / SMS automated notifications & self-service email password reset (`TD-02` / Issue `#44`)
- Paid event tickets or club fee payments
- Native iOS / Android apps & university OBS/SSO login
- Advanced BI analytics dashboards & social chat/comments

---

## 3. Final CCB Closure Sign-Off (Week 13 / Milestone 3)

| CCB Role | Representative | Verification Statement | Status |
| --- | --- | --- | :---: |
| **Project Manager (`DT`)** | Danyal TUNÇ | EVM (`SPI=1.00`, `CPI=1.00`, `0/100 Rule`), Schedule (65d), and Scope Baseline verified 100% intact. | **Signed Off** |
| **Business Analyst (`DD`)** | Devran DUMAN | All 6 MVP modules, pilot KPIs (`AC2`–`AC4`), ISO/IEC 25010 NFRs, and §4.5 exclusions verified. | **Signed Off** |
| **Lead Developer (`MT`)** | Muhammed Taha ŞEN | 3-Role RBAC (`AC5`), KVKK EU (`AC7`), zero blockers (`AC6`), FCA/PCA, and Git SCM (`50/50` CI) verified. | **Signed Off** |
| **Project Sponsor** | Asst. Prof. M. Fatih Mintaş | Pending final Week 13 Milestone 3 evaluation & oral defense review (`AC8`). | **Ready for M3 Review** |
