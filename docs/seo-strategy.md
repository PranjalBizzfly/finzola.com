# SEO Strategy — Finzola 300-Page Architecture

## 1. Metadata & Semantic Structure
- **Unique Titles & Descriptions:** Every single route among the 300 pages defines a unique `seoTitle` (`| Finzola`) and `metaDescription` (135–160 characters) via Next.js `generateMetadata`.
- **Canonical URLs:** Every route sets `alternates.canonical` pointing to `https://finzola.com<slug>`.
- **Open Graph & Twitter Cards:** Per-page `openGraph` and `twitter` metadata with verified brand image `/Finzola%20Logo-01.png` / `/images/finzola-og.png`.
- **Robots:** Default `index: true, follow: true` across all 300 pages; `/robots.txt` allows crawling and declares `Sitemap: https://finzola.com/sitemap.xml`.

## 2. Structured Data (JSON-LD)
- **Homepage:** `SoftwareApplication` + `Organization` + `WebSite` (with `SearchAction`).
- **Detail / Guide / Tax Pages:** `BreadcrumbList` + `TechArticle` / `WebPage` + `FAQPage` (whenever FAQs are rendered).
- **Calculator Pages:** `WebApplication` + `BreadcrumbList` + `FAQPage`.

## 3. Internal Linking Graph
- Global Mega Menu links top hubs and key feature clusters.
- Breadcrumbs on all 299 non-home pages link back to Home and Parent Category Hub.
- Every page displays **4–6 curated Related Pages** (verified non-broken slugs).
- Footer + `/site-map` link every single page cleanly so crawl depth never exceeds 3 clicks from `/`.

