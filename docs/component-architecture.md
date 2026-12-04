# Component Architecture

## 1. Global Shell Components (`src/components/layout/`)
- `SiteHeader`: Sticky shrinking navigation bar (`76px -> 56px`), adaptive Finzola brand logo (`Finzola Favicon.png` + crisp adaptive wordmark), 5 desktop Mega Menu dropdown triggers, Command Search trigger (`/` or `Ctrl+K`), Light/Dark theme toggle, `Sign In` (`https://finzola.com/login`), and `Register Organization` (`/register`).
- `MegaMenu`: Multi-column floating panel (`max-width: 1240px`) displaying grouped Finzola workflows, role/region quick links, and `"All N pages"` category portals.
- `MobileNav`: Responsive slide-down accordion drawer supporting `320px+` screens with zero horizontal overflow.
- `CommandSearch`: Client modal searching all 300 pages in real time by title, category, slug, or keyword with keyboard navigation.
- `SiteFooter`: Deep-navy (`#071324`) multi-column footer linking all 17 categories, interactive calculators, onboarding/legal pages, and `/site-map`.

## 2. Homepage & Showcase Components (`src/components/home/`)
- `HeroLifecycleStage`: Interactive 4-stage Finzola workflow card (`Submit` -> `Approve` -> `Pay` -> `Report`) with realistic verified values (`NL/24-25/0418`, `₹ 1,18,000.00`, `194C @ 2%`, `₹ 1,16,000.00`).
- `InteractiveShowcase`: Auto-advancing tabbed stage (`in-tabs`) with progress bar and bespoke interactive mockups for AI Invoice Reading, Approvals, Finance & TDS Challans, India/UAE Vendor Master, and Payment Calendar.
- `BentoFeatureGrid`: Wide + standard bento feature cards.
- `WorkflowStepsBand`: 4-step lifecycle cards on subtle grid band.
- `RoleMatrixTable`: Interactive 5-role capability & permission matrix (`Super admin`, `Org admin`, `Maker`, `Approver`, `Finance`).
- `WorkspaceSwitcherPreview`: Live interactive company/role switcher (`Company A: Org admin, Maker` <-> `Company B: Approver`).
- `InsightsExportPreview`: Category spend bars, Payment Calendar preview, and report cadence pills.

## 3. Page Template & Tool Components (`src/components/pages/` & `src/components/calculators/`)
- `HubPageTemplate`: Category landing page with hero preview, overview metrics, child-page filterable directory, role matrix, FAQs, and CTA panel.
- `DetailPageTemplate`: Breadcrumbs, structured multi-section article (`H1 -> H2 -> H3`), bespoke category-matched visual widget, practical Finzola walkthrough, FAQ accordion, sticky right-hand `"On This Page"` TOC, Related Pages grid, and CTA panel.
- `CalculatorWorkspace`: Client-interactive calculation engine with strict input validation, zero/edge-case handling, formatted breakdown, formula & assumptions box, worked example, and FAQs across 15 specialized Finzola calculators.
- `OnboardingForm` & `ContactInquiryForm`: Interactive 2-step Organization Registration guide/form matching Finzola's verified fields and structured inquiry form with validation and transparent submission guidance.
- `FaqAccordion`, `Breadcrumbs`, `OnThisPageToc`, `RelatedPagesGrid`, `CtaPanel`, `JsonLd`.

