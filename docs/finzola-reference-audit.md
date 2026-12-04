# Finzola Reference Audit

**Audit Date:** December 4, 2026  
**Authoritative Content Sources:**
1. Attached Official Document: *Finzola Expense Manager — Capabilities & Features (Product Overview, Edition · December 2026)* (14 pages)
2. Live Website Inspection: `https://finzola.com/` (React + Vite PWA SPA, bundle `index-C_z2I_HL.js`, stylesheet `index-BBUiGzI3.css`, `manifest.webmanifest`, `robots.txt`)

---

## 1. Executive Summary

Finzola (`FINZOLA Expense Manager`, `finzola.com`) is a multi-company **Expense, Petty Cash, Approval, Vendor, Tax (India GST/TDS & UAE VAT/TRN), Payment, and Reporting Platform** built for organizations operating one or more legal entities.

Staff submit expenses with invoices; AI extraction populates invoice fields; system-enforced spend limits and approval policies route requests; finance teams pay approved expenses from segregated fund pools (**Petty cash** and **Vendor payments**) with attached proof and TDS challan tracking; and live dashboards, payment calendars, Excel exports, scheduled email reports, webhooks, and scoped APIs keep finance and leadership synchronized.

---

## 2. Live Website (`https://finzola.com/`) Audit Findings

| Attribute | Verified Observation |
|---|---|
| **Document Title** | `FINZOLA Expense Manager` |
| **Meta Description** | `FINZOLA — Expense & Petty Cash Management System` |
| **Theme Color** | `#1a1a2e` |
| **Manifest** | `FINZOLA Expense Manager` (`FINZOLA Expense`), `display: standalone`, `background_color: #ffffff`, `theme_color: #1a1a2e` |
| **Robots.txt** | `User-agent: *` / `Allow: /` |
| **Sitemap.xml** | Not separately served (SPA fallback returns `index.html`, 1,817 bytes) |
| **Public Routes Observed** | `/landing`, `/register`, `/login` |
| **App Routes Observed** | `/select-context`, `/dashboard`, `/expenses`, `/expenses/new`, `/expenses/:id`, `/approvals`, `/finance`, `/vendors`, `/users`, `/expense-insights`, `/export`, `/scheduled-reports`, `/logs`, `/external-data`, `/settings`, `/super-admin/*` (`dashboard`, `organizations`, `organization-requests`, `users`, `approvals`, `vendors`, `analytics`, `reports`, `scheduled-reports`, `settings`, `integrations`, `data-platforms`, `logs`) |
| **Existing Landing Copy (`/landing`)** | H1: *"A Platform for Organization, Operations, & Strategy."* Subtitle: *"FINZOLA provides a centralized enterprise platform to streamline your organization's financial workflows, manage automated approvals, and oversee vendor relationships."* CTAs: `Sign In` (`/login`), `Register Organization` (`/register`) |
| **Verified Registration Form (`/register`)** | 2-step form: Step 1 (`Organization Name`, `Country`, `Base Currency` with auto-currency mapping), Step 2 (`Admin Full Name`, `Admin Email`, `Password`, `Confirm Password`). Submitted requests enter pending approval by the Super Admin, who emails confirmation upon activation. |
| **Verified Visual Assets** | `/Finzola Logo-01.png` (white wordmark + blue ribbon emblem), `/Finzola Favicon.png` (blue layered F-ribbon + invoice icon) |

---

## 3. Product Overview PDF (14 Pages) Audit Findings

The December 2026 Product Overview provides complete, authoritative documentation across 11 functional pillars:
1. **Finzola at a Glance (p. 3):** Capture -> Control -> Pay & Report; 4-step expense lifecycle (`Submit`, `Approve`, `Pay`, `Report`); 5 roles, 2 native regions (India & UAE), 1 login.
2. **Roles & Workspaces (p. 4):** `Super admin`, `Org admin`, `Maker`, `Approver`, `Finance`; single login workspace switcher (`/select-context`); deep email links; personal spend limits (vendor payments vs. petty cash).
3. **Capturing Expenses (p. 5):** OCR + AI extraction for Indian GST and UAE VAT invoices (including scanned/rotated); line-item extraction; total vs. words cross-check; TDS section & rate calculation at entry; duplicate protection; invoice age limits; registered vendors vs. custom UPI payees; petty cash vs. vendor payment pool; review screen.
4. **Approvals (p. 6):** Single-screen approval detail (gross, TDS, net payable, invoice PDF, line items, payee, history); finance user assignment; mandatory rejection reason emailed to maker; Pending & History tabs; configurable rules (auto-approval within limits & fund balance, manual edits auto-approval toggle, org admin mandatory approval toggle, server-enforced self-approval prevention).
5. **Finance & Payments (p. 7):** Payment queue (`Awaiting payment` & `Paid` tabs), search by invoice/vendor/TDS amount/section, transaction reference & date (back-dated allowed), attached payment proof, reject before payment, urgent highlighting; dedicated TDS payments tab (outstanding vs. deposited, challan reference & deposit date); two database-enforced fund pools (`Petty cash` monthly limit with top-up requests; `Vendor payments` company limit).
6. **Vendor Management (p. 8):** One vendor master per company; India GST-ready (auto-fetch business details from GSTIN, PAN, TAN, Account/IFSC/bank/branch, UPI ID); UAE VAT-ready (TRN, IBAN, SWIFT/BIC, account holder, AED & other currencies); agreements on file; create vendor from real invoice during approval; billing address, contacts, active status.
7. **Insights & Reporting (p. 9):** Role-shaped dashboard, spend by category, vendor spending totals, staff pending, Payment Calendar (approved unpaid expenses by planned date, flagging overdue & unplanned), role-formatted Excel exports (with date range & dedicated TDS sheet, plus whole-company Super Admin export), scheduled email reports (Daily, Weekly, Bi-weekly, Monthly 1st/15th/last/custom, or one-time custom).
8. **Notifications (p. 10):** Event matrix across Approver, Finance, Org Admin, Maker for Submitted, Approved/Auto-approved, Rejected, Paid; bundled email digests per person per company (instant or 10-minute batch); deep links; urgency countdown reminders; vendor payment proof emails.
9. **Platform Administration (p. 11):** Super admin console for company onboarding (approve/reject registration requests or create directly), cross-company user/role management & login email changes, cross-company approvals & top-up queue, platform analytics, global defaults (default petty cash limit, max invoice age), per-company org admin approval policy, editable HTML email templates with variables, SMTP & cloud file storage integrations, platform activity logs, cross-company vendor directory & exports.
10. **Integrations & API (p. 12):** Data Platform API (`GET /functions/v1/api-gateway/expenses`, `Authorization: Bearer <your-api-key>`), scoped keys (`expenses`, `approvals`, `finance`, `vendors`, `users`, `organizations`, `logs`), multi-company selection, one-time key display & hashed storage; per-company External Expense Webhook URL & key with separate synced list and instant revocation.
11. **Security & Reliability (p. 13):** Database row-level company data isolation, server-side business rules, duplicate protection, accountable approval & activity logs, OTP password resets, email-confirmed password changes, super-admin-only login email updates, hashed scoped API keys, responsive mobile tables, installable PWA, managed cloud hosting.

---

## 4. Verified Data Lists From Live App Bundle

- **Expense Categories:** `Supplies`, `Equipment`, `Events`, `Marketing`, `Furniture`, `Travel`, `Software`, `Miscellaneous`, `Other`.
- **Indian TDS Sections:** `192` (Salary), `194C` (Contractor Payments), `194I` (Rent), `194A` (Interest), `194J` (Professional Fees), `194H` (Commission & Brokerage), `194` (TDS on Dividend), `195` (Payments to Non-Residents), `194B` (Lottery and Prize Winnings), `194IA` (Sale of Property), `194D` (Insurance Commission), `194O` (E-commerce Transactions), `194Q` (Purchase of Goods), `194R` (Benefits and Perquisites), `192A` (PF Withdrawals).
- **Phone/Country Support Observed in App:** India (`+91`), UAE (`+971`), US (`+1`), CA (`+1`), GB (`+44`), AU (`+61`), NZ (`+64`), SA (`+966`), SG (`+65`), MY (`+60`), and additional international codes.

---

## 5. Unsupported Claims Excluded

Per strict accuracy guidelines, this website does **not** claim or invent:
- Consumer lending, personal savings accounts, credit scores, or debt snowball tools.
- Unverified pricing tiers or per-seat subscription dollar/rupee amounts.
- Customer logos, fabricated testimonials, case study metrics, SOC 2 / ISO 27001 badges, or unverified physical office addresses/phone numbers.

