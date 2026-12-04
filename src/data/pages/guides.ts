import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

function makeGuideTopic(params: {
  slug: string;
  title: string;
  eyebrow: string;
  h1: string;
  lead: string;
  audience: string;
  prereqs: string[];
  steps: { step: string; detail: string }[];
  related?: string[];
}): TopicBlueprint {
  return {
    slug: params.slug,
    title: params.title,
    eyebrow: params.eyebrow,
    h1: params.h1,
    lead: params.lead,
    layoutVariant: "guide",
    targetAudience: params.audience,
    searchIntent: `Step-by-step guide: ${params.title} in Finzola`,
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Format", value: "Step-by-Step Guide" },
      { label: "Steps", value: `${params.steps.length} Actions` },
      { label: "Verified", value: "Dec 2026 Edition" },
    ],
    overviewParagraphs: [
      params.lead,
      "Follow the verified sequence below inside Finzola Expense Manager so your records pass all built-in duplicate, age, approval, and fund-pool checks on the first pass.",
    ],
    capabilitiesTitle: "Before You Start (Checklist)",
    capabilities: params.prereqs,
    controlsParagraphs: [
      "Every step below respects Finzola's role permissions and company data isolation enforced on the server.",
    ],
    walkthroughTitle: "Step-by-Step Instructions",
    walkthroughSteps: params.steps,
    faqs: [
      {
        question: `Who typically follows the ${params.title} workflow?`,
        answer: `This workflow is designed primarily for ${params.audience} inside an active Finzola company workspace.`,
      },
    ],
    relatedSlugs: params.related ?? ["/guides", "/platform", "/faq", "/register-organization"],
    visualKind: "lifecycle",
  };
}

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/guides",
    title: "Guides",
    eyebrow: "Practical Playbooks",
    h1: "Step-by-Step Guides for Every Role in Finzola",
    lead: "Follow clear, practical playbooks from registering your organization and uploading your first GST or UAE VAT invoice to recording TDS challans and configuring webhooks.",
    layoutVariant: "hub",
    targetAudience: "Makers, Approvers, Finance, Org Admins, and Super Admins",
    searchIntent: "Finzola user guides and tutorials",
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Playbooks", value: "14 Hands-On Guides" },
      { label: "Roles", value: "All 5 Roles Covered" },
      { label: "Regions", value: "India & UAE" },
    ],
    overviewParagraphs: [
      "Each guide walks step by step through an actual Finzola screen and workflow, grounded strictly in documented product behavior.",
    ],
    capabilitiesTitle: "Guide Tracks",
    capabilities: [
      "Getting Started: Registering an organization and switching companies & roles.",
      "Capture & Approvals: Submitting India GST & UAE VAT invoices, picking TDS, and setting spend limits.",
      "Finance & Tax: Working the payment queue, depositing TDS challans, and requesting petty cash top-ups.",
      "Reporting & Connectivity: Reading the Payment Calendar, scheduling Excel reports, and setting up API keys & webhooks.",
    ],
    controlsParagraphs: [
      "Every guide pairs cleanly with our interactive calculators and glossary definitions.",
    ],
    walkthroughSteps: [
      { step: "Onboard", detail: "Register organization and configure user roles." },
      { step: "Capture & Approve", detail: "Submit invoices with AI OCR and clear approvals." },
      { step: "Pay & Track Tax", detail: "Attach payment proof and log TDS challans." },
      { step: "Report & Integrate", detail: "Automate Excel digests and API syncs." },
    ],
    faqs: [
      {
        question: "Where should a brand-new team start?",
        answer: "Begin with Registering an Organization (/guides/registering-an-organization), followed by Switching Companies & Roles.",
      },
    ],
    relatedSlugs: [
      "/guides/registering-an-organization",
      "/guides/submitting-a-gst-invoice",
      "/guides/recording-tds-challans",
      "/guides/reading-payment-calendar",
    ],
    visualKind: "lifecycle",
  },
  makeGuideTopic({
    slug: "/guides/registering-an-organization",
    title: "Registering An Organization",
    eyebrow: "Guide 01 · Onboarding",
    h1: "How to Register a New Organization on Finzola",
    lead: "Complete the two-step organization registration request and track Super Admin activation via email.",
    audience: "Founders and Org Admins",
    prereqs: [
      "Legal organization name, operating country, and base currency.",
      "Primary Org Admin full name and corporate email address.",
      "Password meeting minimum 6-character requirement.",
    ],
    steps: [
      { step: "Open Registration", detail: "Navigate to /register-organization on Finzola." },
      { step: "Enter Entity Details (Step 1)", detail: "Provide Organization Name, Country, and Base Currency." },
      { step: "Enter Admin Credentials (Step 2)", detail: "Fill Admin Full Name, Email, and Password." },
      { step: "Await Super Admin Activation", detail: "Watch inbox for Super Admin approval confirmation." },
    ],
    related: ["/register-organization", "/about-us/organization-onboarding-overview", "/guides/switching-companies-and-roles"],
  }),
  makeGuideTopic({
    slug: "/guides/switching-companies-and-roles",
    title: "Switching Companies & Roles",
    eyebrow: "Guide 02 · Workspaces",
    h1: "How to Switch Companies & Roles Under One Login",
    lead: "Move cleanly between companies and per-company roles using the workspace switcher or email deep links.",
    audience: "Multi-company users",
    prereqs: [
      "Active Finzola login assigned to at least one company.",
      "Role assignments configured by Org Admin or Super Admin.",
    ],
    steps: [
      { step: "Sign In Once", detail: "Authenticate at https://finzola.com/login." },
      { step: "Open Workspace Switcher", detail: "View all assigned companies and role badges." },
      { step: "Click Target Workspace", detail: "Screens, currency, and data switch immediately." },
      { step: "Use Email Open Links", detail: "Click Open inside digest emails to auto-switch directly." },
    ],
    related: ["/platform/workspace-switcher", "/roles/one-login-many-companies"],
  }),
  makeGuideTopic({
    slug: "/guides/submitting-a-gst-invoice",
    title: "Submitting A GST Invoice",
    eyebrow: "Guide 03 · India Capture",
    h1: "How to Submit an Indian GST Invoice With AI Reading & TDS",
    lead: "Upload a PDF or scan, review AI-extracted GST fields, select the TDS section, and route to your Approver.",
    audience: "Indian Makers",
    prereqs: [
      "Supplier GST invoice in .pdf, .jpg, .jpeg, or .png format.",
      "Invoice date within the platform's maximum invoice age limit.",
      "Knowledge of Petty Cash vs. Vendor Payment pool and applicable TDS section.",
    ],
    steps: [
      { step: "Open New Expense", detail: "Navigate to /expenses/new inside your Indian company." },
      { step: "Upload GST Invoice", detail: "Drop file and let OCR + AI populate highlighted fields." },
      { step: "Select TDS & Pool", detail: "Pick e.g. 194C · 2% and choose Vendor payment pool." },
      { step: "Review & Route", detail: "Pick an Approver (never yourself) and confirm review screen." },
    ],
    related: ["/capture/indian-gst-invoice-ocr", "/calculators/tds-and-net-payable-calculator"],
  }),
  makeGuideTopic({
    slug: "/guides/submitting-a-uae-vat-invoice",
    title: "Submitting A UAE VAT Invoice",
    eyebrow: "Guide 04 · UAE Capture",
    h1: "How to Submit a UAE VAT Tax Invoice in Finzola",
    lead: "Upload a Dubai or UAE supplier bill, verify AED net and VAT extraction, link a TRN-ready vendor, and submit cleanly.",
    audience: "UAE Makers and operations",
    prereqs: [
      "UAE tax invoice (.pdf, .jpg, .jpeg, or .png) showing AED totals and VAT.",
      "Active UAE company workspace selected in switcher.",
    ],
    steps: [
      { step: "Switch to UAE Entity", detail: "Select UAE company in workspace switcher." },
      { step: "Upload VAT Bill", detail: "Drop PDF or scan onto /expenses/new." },
      { step: "Verify AED & Vendor", detail: "Confirm extracted amounts and link TRN/IBAN vendor." },
      { step: "Submit for Review", detail: "Confirm summary on Review screen." },
    ],
    related: ["/capture/uae-vat-invoice-ocr", "/vendors/uae-vat-ready-vendors", "/calculators/uae-5-vat-calculator"],
  }),
  makeGuideTopic({
    slug: "/guides/selecting-the-right-tds-section",
    title: "Selecting The Right TDS Section",
    eyebrow: "Guide 05 · India Tax",
    h1: "How to Pick the Right Indian TDS Section at Expense Entry",
    lead: "Match common business invoices (contractors, consultants, rent, commissions, goods) to Finzola's 15 verified TDS sections.",
    audience: "Indian Makers and Approvers",
    prereqs: [
      "Taxable base value and GST breakdown from supplier invoice.",
      "Nature of service (freight, consulting, rent, goods, etc.).",
    ],
    steps: [
      { step: "Identify Service Nature", detail: "Match bill to 194C (contractor), 194J (prof.), 194I (rent), etc." },
      { step: "Choose Section & Rate", detail: "Select code inside TDS dropdown on /expenses/new." },
      { step: "Verify Net Payable", detail: "Confirm TDS deducts from taxable base, not GST." },
      { step: "Verify on Approval", detail: "Approver double-checks gross, TDS, and net before payout." },
    ],
    related: ["/tax/indian-tds-workflow-overview", "/calculators/tds-and-net-payable-calculator"],
  }),
  makeGuideTopic({
    slug: "/guides/reviewing-and-approving-expenses",
    title: "Reviewing & Approving Expenses",
    eyebrow: "Guide 06 · Approvals",
    h1: "How to Review, Approve & Assign Finance on One Screen",
    lead: "Use Finzola's Pending queue and single-screen Expense Details card to clear approvals accurately.",
    audience: "Approvers and Org Admins",
    prereqs: [
      "Approver or Org Admin role inside the active company.",
      "Pending expenses assigned to your review queue.",
    ],
    steps: [
      { step: "Open /approvals", detail: "Check Pending tab or click Open from email digest." },
      { step: "Inspect Everything", detail: "Verify gross, TDS, net, invoice PDF, line items, and history." },
      { step: "Assign Finance User", detail: "Select the Finance user who will pay." },
      { step: "Approve or Reject", detail: "Click Approve, or Reject with a clear written reason." },
    ],
    related: ["/approvals/single-screen-approval", "/approvals/required-rejection-reasons"],
  }),
  makeGuideTopic({
    slug: "/guides/setting-personal-spend-limits",
    title: "Setting Personal Spend Limits",
    eyebrow: "Guide 07 · Spend Governance",
    h1: "How Org Admins Configure Personal Vendor & Petty Cash Limits",
    lead: "Automate small everyday approvals safely by setting per-user limits for Vendor Payments and Petty Cash inside /users.",
    audience: "Org Admins",
    prereqs: [
      "Org Admin role in the company.",
      "Approved company pool limits for Petty Cash and Vendor Payments.",
    ],
    steps: [
      { step: "Open /users", detail: "Navigate to User Management as Org Admin." },
      { step: "Select Team Member", detail: "Open user's spend limit settings." },
      { step: "Set Both Ceilings", detail: "Enter Vendor Payment limit and Petty Cash limit." },
      { step: "Check Edit Policy", detail: "Confirm AI-edit auto-approval setting in /settings." },
    ],
    related: ["/roles/personal-spend-limits", "/approvals/auto-approval-within-limits"],
  }),
  makeGuideTopic({
    slug: "/guides/working-the-finance-payment-queue",
    title: "Working The Finance Payment Queue",
    eyebrow: "Guide 08 · Settlement",
    h1: "How Finance Settles Approved Bills With Reference & Proof",
    lead: "Prioritize urgent payouts, verify fund pool balances, settle via bank/UPI/IBAN, and attach proof receipts.",
    audience: "Finance users",
    prereqs: [
      "Finance role inside active company.",
      "Approved expenses waiting in Awaiting Payment tab.",
    ],
    steps: [
      { step: "Check Urgent Rows", detail: "Review highlighted urgent expenses in /finance." },
      { step: "Confirm Pool & Vendor", detail: "Check pool balance and vendor IFSC/UPI/IBAN + agreement." },
      { step: "Execute Payout", detail: "Pay net payable via bank or UPI." },
      { step: "Log Ref & Proof", detail: "Save transaction ref, date (back-dated allowed), and receipt." },
    ],
    related: ["/platform/finance-and-payment-queue", "/payments/attaching-payment-proof"],
  }),
  makeGuideTopic({
    slug: "/guides/recording-tds-challans",
    title: "Recording TDS Challans",
    eyebrow: "Guide 09 · Tax Filing Prep",
    h1: "How to Mark TDS Deposited With Challan Reference & Date",
    lead: "Keep outstanding and deposited TDS separated cleanly in Finance's TDS Payments tab ready for filing.",
    audience: "Indian Finance and tax accountants",
    prereqs: [
      "Paid expenses carrying Indian TDS deductions.",
      "Government challan reference number and payment date.",
    ],
    steps: [
      { step: "Open TDS Payments Tab", detail: "Switch to TDS tab inside /finance." },
      { step: "Review Outstanding TDS", detail: "Verify accrued deductions by section and vendor." },
      { step: "Deposit Government Challan", detail: "Remit legal TDS outside Finzola." },
      { step: "Mark Deposited", detail: "Enter challan reference number and deposit date." },
    ],
    related: ["/platform/tds-payments-tab", "/tax/tds-challan-and-deposits"],
  }),
  makeGuideTopic({
    slug: "/guides/requesting-a-petty-cash-top-up",
    title: "Requesting A Petty Cash Top-Up",
    eyebrow: "Guide 10 · Fund Pools",
    h1: "How to Raise & Approve a Petty Cash Top-Up Request",
    lead: "Request additional monthly petty cash capacity with a clear amount and business reason for Super Admin review.",
    audience: "Finance, Approvers, and Super Admins",
    prereqs: [
      "Finance or Approver role inside the company.",
      "Estimated shortfall calculated (try our Petty Cash Burn Calculator).",
    ],
    steps: [
      { step: "Check Monthly Pool", detail: "Inspect remaining petty cash in /finance." },
      { step: "Raise Top-Up Request", detail: "Enter requested amount and written reason." },
      { step: "Super Admin Reviews", detail: "Request appears in /super-admin/approvals." },
      { step: "Continue Payouts", detail: "Approved top-up restores available petty cash." },
    ],
    related: ["/payments/petty-cash-top-up-requests", "/calculators/petty-cash-burn-calculator"],
  }),
  makeGuideTopic({
    slug: "/guides/onboarding-india-and-uae-vendors",
    title: "Onboarding India & UAE Vendors",
    eyebrow: "Guide 11 · Vendor Master",
    h1: "How to Build Clean India GST & UAE VAT Vendor Records",
    lead: "Add verified suppliers with GSTIN auto-fetch or UAE TRN/IBAN and attach signed agreements on file.",
    audience: "Finance and Org Admins",
    prereqs: [
      "India: GSTIN, PAN, TAN, Account/IFSC or UPI ID.",
      "UAE: TRN, IBAN, SWIFT/BIC, Account Holder.",
      "Signed vendor agreement PDF and billing contact info.",
    ],
    steps: [
      { step: "Open /vendors", detail: "Select active company workspace." },
      { step: "Enter Regional Tax ID", detail: "Use GSTIN auto-fetch (India) or enter TRN (UAE)." },
      { step: "Add Banking & Contacts", detail: "Save IFSC/UPI or IBAN/SWIFT plus billing email." },
      { step: "Upload Agreement", detail: "Attach contract PDF directly to vendor profile." },
    ],
    related: ["/vendors/india-gst-ready-vendors", "/vendors/uae-vat-ready-vendors"],
  }),
  makeGuideTopic({
    slug: "/guides/reading-payment-calendar",
    title: "Reading Payment Calendar",
    eyebrow: "Guide 12 · Cash Planning",
    h1: "How to Plan Vendor Outflows Using the Payment Calendar",
    lead: "Track approved unpaid bills by planned date and resolve flagged overdue and unplanned items before deadlines slip.",
    audience: "Finance and Org Admins",
    prereqs: [
      "Approved expenses waiting in the payment queue.",
      "Access to Expense Insights (/expense-insights).",
    ],
    steps: [
      { step: "Open Insights", detail: "Navigate to /expense-insights and open Payment Calendar." },
      { step: "Check Planned Dates", detail: "Inspect upcoming weekly and monthly payment clusters." },
      { step: "Spot Overdue & Unplanned", detail: "Schedule undated bills and prioritize overdue payables." },
      { step: "Check Pool Runway", detail: "Verify Vendor Pool balance covers upcoming dues." },
    ],
    related: ["/platform/payment-calendar", "/insights/flagging-overdue-and-unplanned-expenses"],
  }),
  makeGuideTopic({
    slug: "/guides/scheduling-recurring-email-and-excel-reports",
    title: "Scheduling Recurring Email & Excel Reports",
    eyebrow: "Guide 13 · Automation",
    h1: "How to Automate Daily, Weekly & Monthly Spend Reports",
    lead: "Send recurring reports across seven built-in schedules, or dispatch one-time custom section packs, to any email recipients.",
    audience: "Org Admins and Super Admins",
    prereqs: [
      "Org Admin or Super Admin permissions.",
      "Recipient email list and desired report sections.",
    ],
    steps: [
      { step: "Open /scheduled-reports", detail: "Navigate to Scheduled Reports." },
      { step: "Select Schedule", detail: "Pick Daily, Weekly, Bi-Weekly, or Monthly (1st/15th/last/custom)." },
      { step: "Choose Sections & Emails", detail: "Add internal or external auditor recipients." },
      { step: "Activate", detail: "Verify reports arrive automatically on schedule." },
    ],
    related: ["/insights/scheduled-email-reports", "/insights/monthly-report-schedules-1st-15th-last-day-and-custom"],
  }),
  makeGuideTopic({
    slug: "/guides/setting-up-data-platform-api-keys-and-webhooks",
    title: "Setting Up Data Platform API Keys & Webhooks",
    eyebrow: "Guide 14 · Integrations",
    h1: "How to Provision Scoped API Keys & External Expense Webhooks",
    lead: "Connect BI tools and accounting ledgers via hashed Bearer keys while ingesting external expenses through per-company webhooks.",
    audience: "Super Admins, Org Admins, and developers",
    prereqs: [
      "Super Admin access for Data Platform API keys.",
      "Org Admin access inside /external-data for company webhooks.",
    ],
    steps: [
      { step: "Issue Scoped API Key", detail: "Select scopes & companies in /super-admin/data-platforms." },
      { step: "Copy Key Once", detail: "Store secret safely (stored only as hash)." },
      { step: "Create Webhook (Optional)", detail: "Generate company URL & key in /external-data." },
      { step: "Monitor & Revoke", detail: "Inspect synced rows separately and revoke anytime." },
    ],
    related: ["/integrations/data-platform-api", "/integrations/external-expense-webhook"],
  }),
];

export const GUIDES_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("guides", t)
);

