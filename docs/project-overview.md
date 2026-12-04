# Project Overview — Finzola 300-Page Enterprise Website

## 1. Mission & Scope
Deliver a production-grade, SEO-optimized, fully responsive **300-page marketing, product documentation, financial-operations calculator, and education website** for **Finzola Expense Manager (`finzola.com`)**.

- **Authoritative Business Content:** Grounded strictly in the December 2026 *Finzola Expense Manager — Capabilities & Features* Product Overview PDF and verified live application assets from `https://finzola.com/`.
- **Design & UX Inspiration:** Adopts the visual polish, multi-level mega menu, interactive tabbed mockups, command search, dual light/dark theming, and structured multi-page information architecture inspired by `https://jupitor-two.vercel.app/` — adapted to Finzola's Deep Navy (`#071324`) and Electric Azure (`#0A82FA`) brand system.

## 2. Core Capabilities Covered
- Multi-company workspace switching under 1 login and 5 server-enforced roles (`Super admin`, `Org admin`, `Maker`, `Approver`, `Finance`).
- OCR + AI invoice reading for Indian GST and UAE VAT invoices (including scanned/rotated documents) with line-item extraction and amount-in-words verification.
- Configurable approval queues, personal spend limits, manual-edit rules, and server-side self-approval prevention.
- Segregated `Petty cash` (monthly limit + top-up requests) and `Vendor payments` (company limit) fund pools re-verified at database payment time.
- Native India (GSTIN auto-fetch, PAN, TAN, IFSC, UPI, 15 TDS sections + challan deposit tracking) and UAE (TRN, VAT, IBAN, SWIFT/BIC, AED & multi-currency) workflows.
- Role-shaped dashboards, Payment Calendar, role-specific Excel exports with TDS sheets, scheduled email reports, bundled email digests, Data Platform API, External Expense Webhooks, and Super Admin console.
- 15 interactive, mathematically verified Finzola tax & fund-pool calculators.

## 3. Target Scale
- **Total Verified Routes:** Exactly **300** unique static/SSG Next.js App Router pages + `/sitemap.xml` + `/robots.txt` + custom `404` page.

