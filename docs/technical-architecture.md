# Technical Architecture

## 1. Core Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 + custom CSS design-token layer (`src/app/globals.css`)
- **Icons:** `lucide-react`
- **Fonts:** `next/font/google` (`Inter`, `Plus Jakarta Sans`, `JetBrains Mono`)

## 2. Routing Strategy for 300 Pages
To ensure clean URL structure, zero duplication, ultra-fast builds, and full static generation (`generateStaticParams`):
- **Dedicated Static Routes:**
  - `/` (Custom 12-section Finzola Homepage)
  - `/site-map` (Searchable 300-page HTML Directory)
  - `/register` (Interactive 2-step Organization Registration guide & preview)
  - `/contact` (Structured Contact & Onboarding Hub)
  - `/pricing` (Verified Organization Onboarding & Configuration Overview)
  - `/calculators` (Interactive Finzola Financial & Tax Calculator Suite Hub)
  - `/calculators/[slug]` (14 dedicated interactive calculators — total 15 `/calculators*` routes)
- **Structured Multi-Category App Router Segments (`[category]` / `[slug]` + Hub routes):**
  - Top-level category hubs (`/platform`, `/roles`, `/capture`, `/approvals`, `/payments`, `/tax`, `/vendors`, `/insights`, `/notifications`, `/integrations`, `/trust`, `/use-cases`, `/guides`, `/glossary`, `/faq`, `/about`)
  - Nested sub-routes rendered via explicit `generateStaticParams()` backed by the strongly typed **300-page canonical registry** (`src/data/pages/`), enforcing **uniqueness of every slug, title, meta description, H1, and bespoke content blocks** at compile time.
- **System SEO Routes:**
  - `src/app/sitemap.ts` -> dynamically emits all **300** canonical URLs at `/sitemap.xml`.
  - `src/app/robots.ts` -> emits `/robots.txt` pointing to `https://finzola.com/sitemap.xml`.
  - `src/app/not-found.tsx` -> rich branded `404` page with quick links and search trigger.

## 3. Data & Content Engine (`src/data/`)
- Modular TypeScript content modules grouped by domain (`main.ts`, `platform.ts`, `roles.ts`, `capture.ts`, `approvals.ts`, `payments.ts`, `tax.ts`, `vendors.ts`, `insights.ts`, `notifications.ts`, `integrations.ts`, `trust.ts`, `calculators.ts`, `useCases.ts`, `guides.ts`, `glossary.ts`, `faqLegal.ts`).
- Every page entry follows a strict `PageRecord` TypeScript interface containing: slug, pageNumber (`1..300`), category, layoutVariant, title, seoTitle, metaDescription, h1, eyebrow, lead, targetAudience, searchIntent, sourceRef, sections (unique structured prose + tables/checklists/callouts), walkthrough, faqs, and relatedSlugs.
- Compile-time / build-time validation script checks: exact count `=== 300`, zero duplicate slugs, zero duplicate SEO titles, zero duplicate meta descriptions, zero broken internal `relatedSlugs`, and zero unsupported terms.

