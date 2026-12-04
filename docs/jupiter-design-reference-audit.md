# Jupiter Design Reference Audit

**Reference URL:** `https://jupitor-two.vercel.app/`  
**Purpose:** UI/UX, navigation, typography, layout rhythm, interactive patterns, and multi-page information architecture inspiration only. No Jupiter business content, branding, or n8n automation features are copied into Finzola.

---

## 1. Structural & Technical Architecture Observed

- **Framework:** Next.js App Router with full SSR, clean nested routes, XML sitemap (`/sitemap.xml`, 413 URLs), HTML directory (`/site-map`), and `robots.txt`.
- **Fonts:** `Inter` (`100–900` variable), `Plus Jakarta Sans`, `Manrope`, and `ui-monospace` for technical snippets.
- **Theme System:** Dual light/dark CSS custom property architecture (`:root` + `html.dark`) with instant theme toggle, smooth transitions, and `prefers-reduced-motion` support.

## 2. Navigation & Header Pattern

- **Sticky Adaptive Header:** `76px` desktop height (`--nav-h: 76px`) collapsing to `56px` (`.site-header.is-scrolled`) with subtle elevation shadow.
- **Multi-Column Mega Menu:** Full-width rounded card (`max-width: 1240px`, `border-radius: 20px`, `backdrop` elevation) organized into clear topic groups with concise links + `"All N pages"` category anchors.
- **Global Command Search (`/` or `Ctrl+K`):** Instant modal search across every page on the site with keyboard navigation (`Esc` to close).
- **Mobile Drawer:** Clean responsive accordion drawer for smaller viewports (`320px–1023px`).

## 3. Homepage 12-Section Visual Rhythm

1. **Asymmetric Hero (`hero-ref`):** Left editorial column (pill badge, tight display headline with gradient accent span, lead copy, primary & secondary CTAs) + right 3D/parallax interactive live preview window (`tilt3d`, floating status badges, clean hairline borders).
2. **4-Column Stats Wash (`stats-wash`):** Translucent stat cells with subtle top accent border expand on hover (`stat-cell`), icon tile (`stat-ic`), and large tabular numerals (`stat-num`).
3. **Interactive Tabbed Showcase (`in-tabs`):** Left vertical tab buttons (`in-tab` with animated progress bar `in-tab-progress` and auto-advance/pause) + right stage (`mk-stage`) rendering interactive UI mockups (`mk-card`, `mk-row`, `mk-bars`, `mk-kv`).
4. **Asymmetric Bento Grid (`bento`, `bento.is-wide`):** Feature cards with gradient wide hero cards, icon tiles (`ic-tile`), mini chips (`chip-sm`), and pointer-reactive radial hover glow.
5. **Process Step Band (`band sec-band`):** Subtle CSS grid pattern with radial mask + step cards (`step-card`, `step-num`) showing end-to-end flow.
6. **Split Feature Showcase:** `0.75fr / 1.25fr` asymmetric split highlighting cross-workspace consistency.
7. **Interactive Role & Use-Case Matrix (`tbl-card` + `uc-panel`):** Windowed table card with traffic-light bar, live status pill, hover-highlighted rows, plus numbered use-case tiles (`uc-num`).
8. **Analytics & Export Band (`show-stage`):** Animated bar visualization and export chips.
9. **Access & Isolation Split (`role-card`):** 2-column feature highlight showing strict role separation and data boundaries.
10. **Benefits Grid (`ben-card`):** Icon-led benefit cards with lift on hover.
11. **FAQ Accordion (`faq-center`):** Clean expandable Q&A list.
12. **Floating CTA Panel (`cta-panel`) & Dark Multi-Column Footer (`--night`):** Grid-backed rounded CTA banner with floating geometric accents (`cta-shape`), followed by a comprehensive dark multi-column footer linking key categories and the full HTML sitemap directory.

## 4. Internal Page Patterns Observed

- **Category Hub Pages (e.g., `/platform`):** Breadcrumb trail, asymmetric hero with interactive preview window (`pm-window`), "How To Read These Pages" guide, Areas-at-a-glance grid, Role matrix, Day-in-the-life timeline, Full child-page directory cards, FAQ, On-this-page sticky TOC (`nav[aria-label="On this page"]`), Related pages, and CTA panel.
- **Detail Pages (e.g., `/features/...`):** Breadcrumbs, Hero + interactive component/diagram, structured deep-dive H2 sections, practical walkthrough scenario, FAQ accordion, sticky right-hand "On This Page" scroll-spy sidebar, Related Pages grid, and Bottom CTA.
- **HTML Sitemap (`/site-map`):** Search/filter bar (`dir-search`), category jump chips (`dir-chips`), and grouped link directories (`dir-sec`, `dir-list`) covering all pages.

