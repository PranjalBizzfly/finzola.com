# Finzola Design System (Jupiter-Inspired Visual Architecture)

## 1. Color Tokens (CSS Variables)

### Light Theme (`:root`)
- `--bg`: `#F4F6FA` (Page canvas)
- `--bg-alt`: `#EEF2F7` (Subtle elevated band canvas)
- `--surface`: `#FFFFFF` (Cards, tables, mega-menu panels)
- `--ink`: `#071324` (Finzola Deep Navy primary ink)
- `--ink-soft`: `#1C2838` (Body paragraphs & secondary headings)
- `--ink-mute`: `#5C687A` (Captions, metadata, breadcrumbs)
- `--line`: `#E2E8F0` (Hairline borders)
- `--brand`: `#0A82FA` (Finzola Electric Azure)
- `--brand-strong`: `#0663C7` (Accessible hover/contrast state)
- `--brand-soft`: `rgba(10, 130, 250, 0.10)` (Icon tiles, badges, pill fills)
- `--accent`: `#38BDF8` (Sky Cyan PDF accent)
- `--on-brand`: `#FFFFFF`
- `--night`: `#071324` (Footer & dark feature band background)

### Dark Theme (`html.dark`)
- `--bg`: `#071324` (Finzola Deep Navy canvas)
- `--bg-alt`: `#0B1B33` (Elevated band canvas)
- `--surface`: `#0E213D` (Cards, mockups, mega-menu panels)
- `--ink`: `#F7F9FC`
- `--ink-soft`: `#E2E8F0`
- `--ink-mute`: `#94A3B8`
- `--line`: `rgba(255, 255, 255, 0.12)`
- `--brand`: `#3399FF`
- `--brand-strong`: `#60B2FF`
- `--brand-soft`: `rgba(51, 153, 255, 0.14)`
- `--accent`: `#38BDF8`
- `--on-brand`: `#FFFFFF`
- `--night`: `#040C18`

## 2. Typography Scale
- **Display & Headings:** `Plus Jakarta Sans`, `Inter`, sans-serif (`font-weight: 700–800`, `letter-spacing: -0.03em`, `text-wrap: balance`).
- **Body & UI:** `Inter`, sans-serif (`16px` base, `1.65` relaxed line-height).
- **Financial Numerals:** `font-variant-numeric: tabular-nums` on all `₹` (INR), `AED`, percentages, dates, and invoice numbers.
- **Technical / API:** `JetBrains Mono` / `ui-monospace` for endpoints (`/functions/v1/api-gateway/expenses`) and TDS codes (`194C · 2%`).

## 3. Elevation, Grid & Motion
- **Container Max Width:** `1440px` with responsive clamp gutters (`clamp(16px, 4vw, 32px)`).
- **Section Rhythm:** `.sec` (`padding-block: 5.25rem`), `.band` subtle grid-masked radial wash, `.bento` asymmetric cards (`1.5rem` radius), `.tbl-card` macOS-chrome table frame.
- **Motion:** Respects `prefers-reduced-motion`; smooth `150ms–350ms` cubic-bezier transitions, subtle hover lift (`-4px`), animated progress tabs, and pointer-light radial highlights.

