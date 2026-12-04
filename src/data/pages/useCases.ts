import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

function makeUseCaseTopic(params: {
  slug: string;
  title: string;
  eyebrow: string;
  h1: string;
  lead: string;
  audience: string;
  points: string[];
}): TopicBlueprint {
  return {
    slug: params.slug,
    title: params.title,
    eyebrow: params.eyebrow,
    h1: params.h1,
    lead: params.lead,
    layoutVariant: "use-case",
    targetAudience: params.audience,
    searchIntent: `${params.title} expense management workflow with Finzola`,
    sourceRef: "Finzola Product Overview PDF pp. 3-13; finzola.com enums",
    keyFacts: [
      { label: "Workflow", value: "Submit -> Pay -> Report" },
      { label: "Controls", value: "Spend Limits & Pools" },
      { label: "Isolation", value: "Per Company" },
    ],
    overviewParagraphs: [
      params.lead,
      "Every scenario outlined here uses only verified Finzola capabilities, multi-company workspaces, OCR + AI invoice reading, two fund pools, India GST/TDS, UAE VAT/TRN, Payment Calendar, and Excel exports.",
    ],
    capabilitiesTitle: "How Finzola Supports This Workflow",
    capabilities: params.points,
    controlsParagraphs: [
      "Database-level enforcement ensures rapid operational execution never weakens financial controls or multi-company isolation.",
    ],
    walkthroughSteps: [
      { step: "Onboard Entities", detail: "Configure company currency, tax system, and fund pools." },
      { step: "Set Roles & Limits", detail: "Assign Makers, Approvers, and Finance with personal limits." },
      { step: "Capture & Settle", detail: "Extract invoices with AI, approve on one screen, and pay with proof." },
      { step: "Monitor & Export", detail: "Track Payment Calendar and schedule Excel packs." },
    ],
    faqs: [
      {
        question: `Does Finzola handle ${params.title.toLowerCase()} across multiple entities?`,
        answer: "Yes. Finzola supports unlimited companies under one login with isolated ledgers, vendor masters, and fund pools per company.",
      },
    ],
    relatedSlugs: ["/use-cases", "/platform", "/calculators", "/register-organization"],
    visualKind: "workspace",
  };
}

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/use-cases",
    title: "Use Cases",
    eyebrow: "Real-World Applications",
    h1: "How Multi-Company Teams Run Spend Operations in Finzola",
    lead: "Explore 14 practical Finzola workflows across holding groups, India-UAE operations, contracting, agencies, retail branches, logistics, and remote finance teams.",
    layoutVariant: "hub",
    targetAudience: "Founders, CFOs, and operations leaders",
    searchIntent: "Finzola use cases by team and industry",
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Blueprints", value: "14 Practical Workflows" },
      { label: "Regions", value: "India & UAE" },
      { label: "Core Fit", value: "Multi-Entity Control" },
    ],
    overviewParagraphs: [
      "Finzola adapts naturally to any organization managing vendor bills, petty cash, and legal taxes across one or more legal entities.",
    ],
    capabilitiesTitle: "Common Patterns Across Teams",
    capabilities: [
      "Multi-company holding structures sharing one login and Super Admin console.",
      "India GST/TDS compliance alongside UAE VAT/TRN and IBAN settlements.",
      "Distributed branch petty cash paired with centralized Vendor Payment pools.",
      "Scheduled Excel packs keeping external accountants and leadership aligned.",
    ],
    controlsParagraphs: [
      "Every use case runs on the same database-enforced rules, zero custom code needed.",
    ],
    walkthroughSteps: [
      { step: "Pick Your Workflow", detail: "Select the closest operational blueprint below." },
      { step: "Check Tax & Pool Fit", detail: "Align Petty Cash, Vendor Pool, and TDS/VAT rules." },
      { step: "Estimate Numbers", detail: "Test scenarios in Finzola's calculators." },
      { step: "Register Org", detail: "Launch onboarding for Super Admin approval." },
    ],
    faqs: [
      {
        question: "Can one Finzola workspace combine both Petty Cash and Vendor invoice workflows?",
        answer: "Yes. Every expense selects either Petty Cash or Vendor Payments right on entry.",
      },
    ],
    relatedSlugs: [
      "/use-cases/multi-company-holding-groups",
      "/use-cases/india-uae-operations",
      "/use-cases/retail-and-multi-branch-petty-cash",
      "/platform",
    ],
    visualKind: "workspace",
  },
  makeUseCaseTopic({
    slug: "/use-cases/multi-company-holding-groups",
    title: "Multi-Company Holding Groups",
    eyebrow: "Group Finance",
    h1: "Unify Five or Ten Subsidiaries Under One Login & Super Admin Console",
    lead: "Give group controllers cross-company oversight while keeping each subsidiary's vendors, approvals, and fund limits cleanly isolated.",
    audience: "Holding companies and multi-entity CFOs",
    points: [
      "Single sign-in workspace switcher moving across subsidiaries instantaneously.",
      "Super Admin cross-company approval queue and petty-cash top-up reviews.",
      "Platform-wide monthly spend trends, category mix, and whole-company Excel exports.",
      "Per-company Org Admin approval policies and global invoice age defaults.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/india-uae-operations",
    title: "India-UAE Operations",
    eyebrow: "Regional Corridor",
    h1: "Manage Indian (INR) & UAE (AED) Entities Side by Side",
    lead: "Process Indian GST & 15 TDS sections in Mumbai or Bengaluru alongside UAE VAT, TRN, and IBAN transfers in Dubai from one login.",
    audience: "India-UAE business groups",
    points: [
      "India entities use GSTIN auto-fetch, PAN, TAN, IFSC, UPI, and TDS challan tracking.",
      "UAE entities use TRN, 5% VAT invoice extraction, IBAN, SWIFT/BIC, and AED.",
      "Shared finance specialists switch between INR and AED companies in one click.",
      "Deep links inside bundled email digests open directly into the right regional entity.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/construction-and-contracting-194c-194i",
    title: "Construction & Contracting (194C / 194I)",
    eyebrow: "Contractor Spend",
    h1: "Control Sub-Contractor Bills, 194C/194I TDS & Site Petty Cash",
    lead: "Capture rotated site scans, enforce Section 194C/194I deductions, verify vendor agreements, and cap site petty cash monthly.",
    audience: "Construction, engineering, and site operations",
    points: [
      "Scanned and rotated invoice OCR reads supplier bills uploaded from mobile PWA.",
      "Applies Section 194C (1%/2%) contractor and 194I machinery/site rent TDS at entry.",
      "Vendor agreements kept on file to check contractor rates during review.",
      "Monthly Petty Cash pool + top-up requests keep site cash strictly governed.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/professional-services-and-agencies-194j",
    title: "Professional Services & Agencies (194J)",
    eyebrow: "Advisory & Retainers",
    h1: "Simplify Freelancer, Consulting & Marketing Spend With Section 194J",
    lead: "Handle Events, Marketing, and Software invoices with clear client-ready vendor records and scheduled project spend exports.",
    audience: "Marketing agencies, consultancies, and studios",
    points: [
      "Section 194J (10% / 2%) TDS deduction calculated automatically on entry.",
      "Marketing, Events, Travel, and Software spend categories tracked live.",
      "Custom UPI payees for one-off creators without cluttering Vendor Master.",
      "Weekly or bi-weekly scheduled email reports to agency partners.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/e-commerce-and-logistics-operations",
    title: "E-Commerce & Logistics Operations",
    eyebrow: "High-Volume Invoices",
    h1: "Process Freight, Warehouse & Marketplace Bills Without Duplicate Payouts",
    lead: "Mirror Finzola's Northline Logistics workflow: AI reads freight invoices, blocks duplicates, applies 194C/194O, and schedules batch payouts.",
    audience: "Logistics, freight, and e-commerce operators",
    points: [
      "AI reads freight invoices (e.g., NL/24-25/0418) with line items and words check.",
      "Duplicate invoice protection prevents paying the same airway or freight bill twice.",
      "Payment Calendar highlights overdue or unplanned approved carrier payouts.",
      "External Expense Webhook ingests automated bills from external OMS/TMS tools.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/retail-and-multi-branch-petty-cash",
    title: "Retail & Multi-Branch Petty Cash",
    eyebrow: "Branch Spend Control",
    h1: "Govern Store & Branch Petty Cash Without Spreadsheet Chases",
    lead: "Give store managers personal petty cash limits under a capped monthly pool while requiring photo receipts on every payout.",
    audience: "Retail chains, showrooms, and multi-branch teams",
    points: [
      "Mobile PWA camera uploads handle crumpled or rotated store receipts.",
      "Personal petty cash limits auto-approve routine store supplies fast.",
      "Monthly pool limit stops unchecked overrun; branch leads raise top-up requests.",
      "Custom UPI payees settle local maintenance in seconds with screenshot proof.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/hospitality-and-events-management",
    title: "Hospitality & Events Management",
    eyebrow: "Events & Suppliers",
    h1: "Track Event Vendors, Urgency Countdowns & One-Off Payouts",
    lead: "Manage tight event vendor deadlines using urgent payment highlights, reminder countdowns, and Equipment/Events category tracking.",
    audience: "Event production and hospitality teams",
    points: [
      "Events, Supplies, Travel, and Equipment categories organize post-event reporting.",
      "Urgent flags and countdown reminders keep time-critical vendor deposits on track.",
      "Vendor-ready payment confirmation emails share proof instantly with venues.",
      "One-time custom reports summarize spend right after an event concludes.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/manufacturing-and-goods-procurement-194q",
    title: "Manufacturing & Goods Procurement (194Q)",
    eyebrow: "Supply Chain Bills",
    h1: "Govern Raw Material, Equipment & 194Q Procurement Payouts",
    lead: "Pair Vendor Payment company limits, contract agreements on file, GSTIN lookup, and Section 194Q calculations.",
    audience: "Manufacturing procurement and AP teams",
    points: [
      "GSTIN auto-fetch standardizes industrial supplier onboarding.",
      "Vendor agreements attached directly to supplier records for rate checks.",
      "Section 194Q (0.1%) purchase-of-goods deductions tracked to challan.",
      "Dual-gate Vendor Pool limits prevent over-committed payouts.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/technology-and-saas-procurement",
    title: "Technology & SaaS Procurement",
    eyebrow: "Software & Global Bills",
    h1: "Manage Software Subscriptions, Cross-Border Invoices & BI API Sync",
    lead: "Track Software category spend, Section 195 cross-border remittances, UAE SWIFT wires, and Data Platform API pipelines.",
    audience: "IT procurement, SaaS ops, and finance teams",
    points: [
      "Dedicated Software & Equipment categories on live dashboards.",
      "Supports UAE international SWIFT/BIC and non-resident Section 195 workflows.",
      "Data Platform API syncs approved software spend directly to BI warehouses.",
      "Duplicate invoice checks stop double-billing on annual/monthly renewals.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/multi-location-clinics-and-diagnostic-labs",
    title: "Multi-Location Clinics & Diagnostic Labs",
    eyebrow: "Healthcare Operations",
    h1: "Standardize Supplies, Equipment & Professional Fees Across Clinics",
    lead: "Run each clinic or lab location cleanly under separate spend limits while finance settles Section 194J consultant bills centrally.",
    audience: "Clinic networks and healthcare groups",
    points: [
      "Track Supplies and Equipment invoices across clinic branches.",
      "Handle consultant doctor fees cleanly under Section 194J.",
      "Separate company entities or centralized Finance payment queues.",
      "Scheduled monthly Excel packs simplify group healthcare audits.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/real-estate-and-property-management",
    title: "Real Estate & Property Management",
    eyebrow: "Leases & Maintenance",
    h1: "Manage 194I Rent, 194H Brokerage & Maintenance Vendors Cleanly",
    lead: "Keep property entities isolated while managing contractor maintenance, brokerage commissions, and rental schedules in one system.",
    audience: "Property managers and real estate SPVs",
    points: [
      "SPV entities isolated per property under one Finzola login.",
      "Handles Section 194C (maintenance), 194H (brokerage), 194I (rent), and 194IA.",
      "Vendor agreements and PAN/GSTIN stored cleanly per SPV.",
      "Payment Calendar keeps recurring property vendor obligations visible.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/distribution-and-wholesale-networks",
    title: "Distribution & Wholesale Networks",
    eyebrow: "Regional Warehouses",
    h1: "Control Warehouse Rent, Freight & Regional Petty Cash Pools",
    lead: "Combine GST invoice capture, Payment Calendar visibility, and daily/weekly email digests across regional distribution hubs.",
    audience: "Distributors and wholesale finance teams",
    points: [
      "Daily or weekly scheduled reports keep regional managers accountable.",
      "Invoice age limit policy stops late warehouse bills from disrupting closes.",
      "Finance queue searchable by vendor, invoice, or TDS section.",
      "Back-dated payment recording aligns bank statements with dispatch payouts.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/family-offices-and-multi-entity-groups",
    title: "Family Offices & Multi-Entity Groups",
    eyebrow: "Cross-Entity Governance",
    h1: "Enforce Org Admin Approval Policies & Audit Trails Across Holdings",
    lead: "Require peer approval even on Org Admin submissions while giving Super Admins whole-company exports and platform activity logs.",
    audience: "Family office controllers and trustees",
    points: [
      "Super Admin toggle mandates approval for every Org Admin expense.",
      "Server-enforced self-approval prohibition across every entity.",
      "Whole-company Excel exports and cross-company analytics.",
      "Searchable login and action logs across every managed entity.",
    ],
  }),
  makeUseCaseTopic({
    slug: "/use-cases/distributed-finance-and-remote-approver-teams",
    title: "Distributed Finance & Remote Approver Teams",
    eyebrow: "Async Remote Flow",
    h1: "Approve & Settle Invoices From Anywhere via PWA & Deep Email Links",
    lead: "Help traveling directors and remote finance staff with 10-minute bundled digests, direct Open links, and mobile-ready tables.",
    audience: "Remote and hybrid finance teams",
    points: [
      "Installable PWA works cleanly across phones, tablets, and laptops.",
      "10-minute email digests keep remote approvers informed without inbox spam.",
      "Open links drop reviewers directly into the right company and single-screen card.",
      "Urgency countdowns ensure critical payouts never stall across time zones.",
    ],
  }),
];

export const USE_CASES_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("use-cases", t)
);

