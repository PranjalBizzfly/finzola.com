import { CategoryMeta } from "@/types/page";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "main",
    name: "Main & Company",
    shortName: "Company",
    hubSlug: "/about-us",
    description:
      "Finzola product overview, multi-company architecture, India and UAE focus, onboarding, and directory.",
    targetCount: 15,
    group: "Platform",
  },
  {
    id: "platform",
    name: "Platform",
    shortName: "Platform",
    hubSlug: "/platform",
    description:
      "Every workspace screen inside Finzola from the context switcher and dashboard to the Super Admin console.",
    targetCount: 20,
    group: "Platform",
  },
  {
    id: "roles",
    name: "Roles",
    shortName: "Roles",
    hubSlug: "/roles",
    description:
      "Five server-enforced roles, single-login workspace switching, spend limits, and self-approval isolation.",
    targetCount: 15,
    group: "Platform",
  },
  {
    id: "capture",
    name: "Capture",
    shortName: "Capture",
    hubSlug: "/capture",
    description:
      "OCR and AI extraction for Indian GST and UAE VAT invoices, line items, duplicate checks, and routing.",
    targetCount: 25,
    group: "Operations & Tax",
  },
  {
    id: "approvals",
    name: "Approvals",
    shortName: "Approvals",
    hubSlug: "/approvals",
    description:
      "Single-screen approval queues, auto-approval thresholds, manual-edit policies, and rejection loops.",
    targetCount: 20,
    group: "Operations & Tax",
  },
  {
    id: "payments",
    name: "Payments",
    shortName: "Payments",
    hubSlug: "/payments",
    description:
      "Awaiting payment queues, transaction proofs, Petty Cash monthly limits, Vendor Payment pools, and top-ups.",
    targetCount: 25,
    group: "Operations & Tax",
  },
  {
    id: "tax",
    name: "Tax",
    shortName: "Tax",
    hubSlug: "/tax",
    description:
      "All 15 Indian TDS sections, TDS challan tracking, Indian GST workflows, and UAE VAT / TRN compliance.",
    targetCount: 25,
    group: "Operations & Tax",
  },
  {
    id: "vendors",
    name: "Vendors",
    shortName: "Vendors",
    hubSlug: "/vendors",
    description:
      "One vendor master per company supporting India GSTIN auto-fetch, UPI, UAE TRN, IBAN, SWIFT, and agreements.",
    targetCount: 20,
    group: "Operations & Tax",
  },
  {
    id: "insights",
    name: "Insights",
    shortName: "Insights",
    hubSlug: "/insights",
    description:
      "Role-shaped dashboards, Payment Calendar, role-formatted Excel exports, and scheduled email reports.",
    targetCount: 20,
    group: "Developers & Security",
  },
  {
    id: "notifications",
    name: "Notifications",
    shortName: "Notifications",
    hubSlug: "/notifications",
    description:
      "Role event matrices, 10-minute bundled digests, deep company links, urgency countdowns, and email templates.",
    targetCount: 15,
    group: "Developers & Security",
  },
  {
    id: "integrations",
    name: "Integrations",
    shortName: "Integrations",
    hubSlug: "/integrations",
    description:
      "Data Platform API, scoped hashed keys, external expense webhooks, SMTP, cloud storage, and Super Admin tools.",
    targetCount: 20,
    group: "Developers & Security",
  },
  {
    id: "trust",
    name: "Trust",
    shortName: "Trust",
    hubSlug: "/trust-and-security",
    description:
      "Database row-level company isolation, server-side rules, duplicate protection, OTP security, and PWA.",
    targetCount: 15,
    group: "Developers & Security",
  },
  {
    id: "calculators",
    name: "Calculators",
    shortName: "Calculators",
    hubSlug: "/calculators",
    description:
      "15 mathematically accurate calculators for Indian TDS, GST, UAE VAT, Petty Cash burn, and Vendor fund pools.",
    targetCount: 15,
    group: "Tools & Resources",
  },
  {
    id: "use-cases",
    name: "Use Cases",
    shortName: "Use Cases",
    hubSlug: "/use-cases",
    description:
      "How multi-company groups, India-UAE operators, agencies, contractors, and finance teams run spend in Finzola.",
    targetCount: 15,
    group: "Tools & Resources",
  },
  {
    id: "guides",
    name: "Guides",
    shortName: "Guides",
    hubSlug: "/guides",
    description:
      "Practical onboarding, invoice submission, TDS challan deposit, Payment Calendar, and webhook setup guides.",
    targetCount: 15,
    group: "Tools & Resources",
  },
  {
    id: "glossary",
    name: "Glossary",
    shortName: "Glossary",
    hubSlug: "/glossary",
    description:
      "Clear definitions for GSTIN, PAN, TAN, TDS sections, challans, UAE TRN, IBAN, SWIFT/BIC, and fund pools.",
    targetCount: 10,
    group: "Tools & Resources",
  },
  {
    id: "faq",
    name: "FAQ",
    shortName: "FAQ",
    hubSlug: "/faq",
    description:
      "Categorized FAQs, verified onboarding and configuration overview, privacy, terms, and PWA notices.",
    targetCount: 10,
    group: "Tools & Resources",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryMeta["id"], CategoryMeta>;

