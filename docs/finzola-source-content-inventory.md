# Finzola Source Content Inventory

## 1. Primary Authoritative Documents
1. **Finzola Expense Manager — Capabilities & Features (Product Overview, Edition · December 2026)** (14 pages, PDF).
2. **Live Application Bundle (`https://finzola.com/`)**:
   - `index.html`, `manifest.webmanifest`, `robots.txt`
   - `/Finzola Logo-01.png`, `/Finzola Favicon.png`
   - React SPA routes & data enums (`index-C_z2I_HL.js`)

## 2. Inventory by Functional Domain

| Source Section | Page / Origin | Verified Facts Extracted |
|---|---|---|
| **Cover & Back Cover** | PDF pp. 1, 14 | Title: `Finzola Expense Manager`; Taglines: *"Every expense, accounted for."*, *"From invoice to payment, every expense captured, approved, paid and reported — in one place."* |
| **01 · Finzola at a Glance** | PDF p. 3 | Multi-company platform; Capture -> Control -> Pay & Report; 4 steps (`Submit`, `Approve`, `Pay`, `Report`); `5` roles, `2` regions (India & UAE), `1` login. |
| **02 · Roles & Workspaces** | PDF p. 4 | `Super admin`, `Org admin`, `Maker`, `Approver`, `Finance`; workspace switcher; email deep links; personal spend limits (vendor payments & petty cash). |
| **03 · Capturing Expenses** | PDF p. 5 | OCR + AI extraction (Indian GST & UAE VAT, scanned/rotated); vendor, invoice no./date, amounts, tax, line items, total-vs-words cross-check; TDS section & rate at entry; duplicate & invoice-age checks; registered vendors vs. UPI custom payees; petty cash vs. vendor pool; maker picks approver (never self); review screen. |
| **04 · Approvals** | PDF p. 6 | Single-screen approval view (`₹ 1,18,000.00` gross, `194C @ 2%` `-₹ 2,000.00`, `₹ 1,16,000.00` net payable example); finance user assignment; mandatory rejection reason emailed to maker; Pending & History tabs; auto-approval within spend limit & fund balance; manual-edit auto-approval rule; org admin mandatory approval toggle; server-enforced self-approval block. |
| **05 · Finance & Payments** | PDF p. 7 | `Awaiting payment` & `Paid` tabs; search by invoice, vendor, TDS amount or section; transaction reference & payment date (back-dated allowed); payment proof upload; reject before payment; urgent highlight; dedicated TDS tab (challan/reference & deposit date, outstanding vs. deposited); Petty cash monthly limit + top-up requests; Vendor payments company limit + database check on payment. |
| **06 · Vendor Management** | PDF p. 8 | One vendor master per company; India (GSTIN auto-fetch, PAN, TAN, Account, IFSC, bank, branch, UPI ID); UAE (TRN, IBAN, SWIFT/BIC, account holder, AED & other currencies); vendor agreements on file; create vendor from invoice during approval; billing address, contact person, email, phone, active status. |
| **07 · Insights & Reporting** | PDF p. 9 | Role-shaped dashboard; spend by category; vendor spending totals; staff pending; Payment Calendar (planned date, overdue & unplanned flags); role-formatted Excel exports (my expenses, approver, finance, super admin whole-company, date range header, dedicated TDS sheet); scheduled email reports (`Every day`, `Every week`, `Every 2 weeks`, `Monthly — 1st`, `15th`, `last day`, `custom date`, or one-time custom). |
| **08 · Notifications** | PDF p. 10 | Event matrix for Approver, Finance, Org Admin, Maker across Submitted, Approved/Auto-approved, Rejected, Paid; bundled email digests (instant or every 10 minutes); Open deep link; urgency countdown reminders; payment confirmation proof emails for vendors. |
| **09 · Platform Administration** | PDF p. 11 | Super admin console: registration approval/rejection & direct creation; cross-company users & login email updates; cross-company approvals & top-up queue; platform analytics; global defaults (petty cash limit, max invoice age); org admin approval policy toggle; editable HTML email templates with variables; email/SMTP & cloud storage integrations; searchable activity logs; cross-company vendor directory & exports. |
| **10 · Integrations & API** | PDF p. 12 | Data Platform API (`GET /functions/v1/api-gateway/expenses`, `Authorization: Bearer <your-api-key>`); 7 scopes (`expenses`, `approvals`, `finance`, `vendors`, `users`, `organizations`, `logs`); multi-company keys shown once & stored as hash; per-company External Expense Webhook URL & key with separate synced list and revocation. |
| **11 · Security & Reliability** | PDF p. 13 | Row-level company data isolation; server-side business rules; duplicate protection; approval history & activity logs; OTP password reset; email-confirmed password change; super-admin-only login email change; hashed scoped API keys; responsive mobile tables; installable PWA; managed cloud hosting. |
| **Live SPA Enums** | `finzola.com` JS | 9 Expense Categories (`Supplies`, `Equipment`, `Events`, `Marketing`, `Furniture`, `Travel`, `Software`, `Miscellaneous`, `Other`); 15 Indian TDS Sections (`192`, `194C`, `194I`, `194A`, `194J`, `194H`, `194`, `195`, `194B`, `194IA`, `194D`, `194O`, `194Q`, `194R`, `192A`); 2-step `/register` workflow. |

