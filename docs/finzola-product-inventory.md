# Finzola Product Inventory

## 1. Core Product Modules

| Module | Live App Route | Key Capabilities |
|---|---|---|
| **Workspace Context Switcher** | `/select-context` | 1 login across multiple companies and roles; instant context switch updates screens, permissions, and data. |
| **Role-Shaped Dashboard** | `/dashboard` | Recent expenses, spend by category across custom date ranges, scoped to active role (submitted, approved, or paid). |
| **New Expense & AI Capture** | `/expenses/new` | OCR + AI extraction for India GST & UAE VAT invoices (including scanned/rotated), line items, words-vs-total check, TDS calculation, duplicate & invoice age checks. |
| **Expenses Ledger & Detail** | `/expenses`, `/expenses/:id` | Status tracking, urgent marking, reminder countdown, full approval history, invoice attachment, payment proof viewer. |
| **Approvals Queue** | `/approvals` | Pending & History tabs, single-screen decision view, gross/TDS/net breakdown, finance user assignment, mandatory rejection reason, vendor creation on approval. |
| **Finance & TDS Queue** | `/finance` | Awaiting payment & Paid tabs, search by invoice/vendor/TDS, transaction ref & back-dated payment date, proof upload, TDS challan deposit tab, Petty cash & Vendor pool checks. |
| **Vendor Master** | `/vendors` | Per-company vendor registry: India (GSTIN auto-fetch, PAN, TAN, IFSC, bank, UPI) & UAE (TRN, IBAN, SWIFT/BIC, AED), agreements on file, active status. |
| **Expense Insights & Calendar** | `/expense-insights` | Vendor spending totals, staff pending requests, Payment Calendar for approved unpaid expenses with overdue & unplanned flags. |
| **Excel Exports** | `/export` | Role-formatted workbooks (my expenses, approver, finance, super admin whole-company) with date range headers and dedicated TDS sheet. |
| **Scheduled Email Reports** | `/scheduled-reports` | Daily, weekly, bi-weekly, monthly (1st, 15th, last, custom) recurring delivery or one-time custom section reports. |
| **External Data & Webhooks** | `/external-data` | Per-company webhook URL & key for external expense ingestion, separate synced expense list, instant revocation. |
| **Activity Logs & Settings** | `/logs`, `/settings` | Searchable audit trail, company notification cadence (instant vs. 10-min digest), manual-edit auto-approval rule, invoice age limits, spend limits. |
| **Super Admin Console** | `/super-admin/*` | Company onboarding approvals, direct company creation, cross-company users/approvals/vendors/analytics, global defaults, HTML email templates, SMTP & storage config, Data Platform API keys. |

