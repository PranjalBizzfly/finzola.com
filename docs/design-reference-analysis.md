# Design Reference Analysis — Translating Jupiter Patterns to Finzola

## 1. How Jupiter's Design Principles Adapt to Finzola

| Design Dimension | Jupiter Pattern | Finzola Adaptation |
|---|---|---|
| **Color Palette** | Emerald (`#178244`) + Gold (`#b98d2f`) on Slate | **Finzola Electric Azure (`#0A82FA`) + Sky Cyan (`#38BDF8`) on Deep Navy (`#071324`) & Crisp Slate (`#F4F6FA`)** — preserving 100% of Finzola's brand identity while inheriting Jupiter's high-contrast surface hierarchy. |
| **Typography** | `Inter` + `Plus Jakarta Sans` + `ui-monospace` | Same crisp font stack with `tabular-nums` for `₹` (INR) and `AED` financial amounts, invoice numbers (`NL/24-25/0418`), and TDS codes (`194C · 2%`). |
| **Header & Mega Menu** | Sticky shrinking navbar + 5-panel mega menu + `/` command search + theme toggle | Finzola Mega Menu organized into: **Platform** (Workspaces, Capture, Approvals, Finance), **Tax & Vendors** (TDS, India GST, UAE VAT, Vendor Master), **Insights & API** (Dashboards, Payment Calendar, Exports, Data API & Webhooks), **Calculators & Tools**, and **Learn & Guides**. Includes `Sign In` (`https://finzola.com/login`) and `Register Organization` (`/register`). |
| **Interactive Hero Stage** | Animated workflow execution card | **Interactive Finzola Expense Lifecycle Preview**: live switcher between *Submit (AI Invoice Read)* -> *Approve (TDS 194C Breakdown)* -> *Pay (Fund Pool & Proof)* -> *Report (Payment Calendar & Export)*. |
| **Internal Page Variety** | Hub layout, Feature deep-dive with sticky TOC, Role matrix, Directory | Multiple tailored layouts across Finzola's 300 pages: **Category Hub**, **Feature Deep-Dive + Interactive Mockup**, **Tax/TDS Reference Spec**, **Interactive Calculator Workspace**, **Role Capability Matrix**, **Step-by-Step Guide**, **Industry Use-Case Blueprint**, **Glossary Entry**, **FAQ Group**, and **Legal Policy**. |
| **Visual Restraint** | Clean borders, subtle grid masks, zero neon clutter | Strict adherence to enterprise financial polish: hairline borders, purposeful hover lift, zero fake testimonials, zero unrelated stock photography. |

