# Project Roadmap

## Phase 1: Discovery, Audits & Architecture (Complete)
- Audit `Finzola Expense Manager` Product Overview PDF (14 pages) and live `https://finzola.com/` assets/routes.
- Audit `https://jupitor-two.vercel.app/` design system, layout patterns, mega menu, and page structures.
- Document content gaps and establish the 300-page Finzola-grounded architecture.

## Phase 2: Next.js Foundation & Design System
- Initialize Next.js App Router + TypeScript + Tailwind CSS project.
- Copy verified Finzola brand assets (`Finzola Favicon.png`, `Finzola Logo-01.png`) into `public/`.
- Implement Finzola light/dark CSS token system and typography in `globals.css` and `layout.tsx`.

## Phase 3: Layout, Navigation & Core Components
- Build `SiteHeader`, `MegaMenu`, `MobileNav`, `CommandSearch`, `SiteFooter`, and `ThemeToggle`.
- Build reusable UI mockups, `HubPageTemplate`, `DetailPageTemplate`, `FaqAccordion`, `OnThisPageToc`, `Breadcrumbs`, and `CtaPanel`.

## Phase 4: 300-Page Data Registry & Interactive Calculators
- Author all 17 modular domain data files totaling **exactly 300 unique pages** with rich sections, tables, walkthroughs, FAQs, and verified cross-links.
- Build and unit-test the 15 mathematically accurate Finzola financial & tax calculators (`src/lib/calculators.ts` + `CalculatorWorkspace`).
- Export `docs/sitemap.md` and `docs/page-inventory.md` directly from the verified registry.

## Phase 5: Route Implementation, SEO & Verification
- Wire all App Router routes, `sitemap.ts`, `robots.ts`, `not-found.tsx`, `/site-map`, `/register`, `/contact`, and `/pricing`.
- Run TypeScript check, ESLint, unit tests for all calculators & 300-page registry integrity, `next build`, and responsive/route QA.
- Complete `docs/implementation-report.md`, `docs/testing-report.md`, and `docs/deployment-guide.md`.

