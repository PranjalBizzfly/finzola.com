# Deployment Guide

## 1. Local Development & Verification

```bash
npm install
npm run verify:pages
npm run verify:calculators
npm run typecheck
npm run lint
npm run dev
```

Open `http://localhost:3000` in your browser.

## 2. Production Build & Start

```bash
npm run build
npm run start
```

All 300 pages, `/sitemap.xml`, `/robots.txt`, and `/_not-found` are pre-rendered as static/SSG routes at build time (`304` total static output routes).

## 3. Deploying to Vercel or Node Hosting

1. Connect the repository containing this Next.js App Router project.
2. Build Command: `npm run build`
3. Output: standard Next.js `.next` App Router output (no special runtime database or secret environment variables required for the marketing, documentation, and client-side calculator site).
4. Verify post-deploy:
   - `https://finzola.com/`
   - `https://finzola.com/sitemap.xml` (300 URLs)
   - `https://finzola.com/robots.txt`
   - `https://finzola.com/site-map`
   - `https://finzola.com/calculators/tds-net-payable-calculator`

## 4. Live Application Handoffs

- **Sign In:** `https://finzola.com/login`
- **Organization Registration:** `/register` previews and validates the 2-step form, then hands off to `https://finzola.com/register` for Super Admin activation.

