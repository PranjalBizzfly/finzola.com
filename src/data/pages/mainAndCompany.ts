import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/",
    title: "Finzola Expense Manager",
    eyebrow: "Product Overview · Edition December 2026",
    h1: "Every Expense, Accounted For.",
    lead: "Capture invoices, route approvals, pay vendors and report on spend, across every company you run, from one secure workspace.",
    layoutVariant: "home",
    targetAudience: "Founders, CFOs, finance teams, and multi-company operations",
    searchIntent: "Multi-company expense management platform overview",
    sourceRef: "Finzola Product Overview PDF pp. 1-3; finzola.com/landing",
    keyFacts: [
      { label: "Roles", value: "5 Enforced Roles" },
      { label: "Regions", value: "India & UAE Native" },
      { label: "Access", value: "1 Unified Login" },
    ],
    overviewParagraphs: [
      "Finzola is an expense management platform built specifically for organizations operating more than one company.",
      "Staff submit expenses with their invoice, approvers review them, finance pays them with proof attached, and every step is recorded, checked in the database, and reportable.",
    ],
    capabilitiesTitle: "Three Core Pillars",
    capabilities: [
      "Capture: Upload an invoice and AI extracts vendor, invoice number, date, tax, and line items in seconds.",
      "Control: Spend limits, fund pools, approval rules, and duplicate checks enforced by the system.",
      "Pay & Report: Finance pays with proof attached, TDS is tracked to challan, and reports reach inboxes on schedule.",
    ],
    controlsParagraphs: [
      "Every control lives in the database itself rather than relying only on screen validation, keeping company data isolated and auditable.",
    ],
    walkthroughSteps: [
      { step: "Submit", detail: "Maker uploads invoice, verifies AI extraction, and picks approver." },
      { step: "Approve", detail: "Approver reviews on one screen, approves or rejects, and assigns finance user." },
      { step: "Pay", detail: "Finance records transaction reference and proof against Petty Cash or Vendor Pool." },
      { step: "Report", detail: "Everyone is notified and spend flows into dashboards, Payment Calendar, and Excel." },
    ],
    faqs: [
      {
        question: "What does Finzola manage?",
        answer: "Finzola manages multi-company expenses, petty cash, invoice OCR capture, approval routing, vendor masters, India GST/TDS, UAE VAT/TRN, payments, and scheduled reporting.",
      },
    ],
    relatedSlugs: ["/platform", "/about-us/how-it-works", "/register-organization", "/calculators"],
    visualKind: "lifecycle",
  },
  {
    slug: "/about-us",
    title: "About Us",
    eyebrow: "01 / Overview",
    h1: "One Place for the Whole Life of an Expense",
    lead: "Finzola gives multi-company organizations one structured workspace where every rupee and dirham stays traceable from invoice upload to vendor payment.",
    layoutVariant: "hub",
    targetAudience: "Executive teams and finance leaders evaluating Finzola",
    searchIntent: "Learn what Finzola Expense Manager does",
    sourceRef: "Finzola Product Overview PDF pp. 1-3",
    keyFacts: [
      { label: "Edition", value: "December 2026" },
      { label: "Scope", value: "Multi-Company" },
      { label: "Workflow", value: "Invoice to Payment" },
    ],
    overviewParagraphs: [
      "Running multiple legal entities often means scattered spreadsheets, WhatsApp approval chases, and disconnected vendor lists. Finzola brings every company into one unified login while isolating each company's rows in the database.",
      "Instead of bolting tax rules onto a generic form, Finzola builds Indian GST and TDS workflows alongside UAE VAT, TRN, and IBAN transfers directly into invoice entry, approvals, and payment queues.",
    ],
    capabilitiesTitle: "What Sets Finzola Apart",
    capabilities: [
      "Designed around real multi-company operations with instant workspace switching.",
      "AI invoice reading across scanned and rotated Indian GST and UAE VAT documents.",
      "Two separate fund pools, Petty Cash and Vendor Payments, checked at payment time.",
      "Role-shaped dashboards, Payment Calendar, Excel exports, and scheduled email reports.",
    ],
    controlsParagraphs: [
      "Permissions, spend limits, self-approval blocks, and fund pool balances are verified at the database level so business rules cannot be skipped.",
    ],
    walkthroughSteps: [
      { step: "Onboard Companies", detail: "Submit organization request or create entities directly via Super Admin." },
      { step: "Assign Roles", detail: "Give each team member their exact role per company." },
      { step: "Run Daily Spend", detail: "Capture invoices, enforce spend limits, and settle payments with proof." },
      { step: "Review & Export", detail: "Monitor Payment Calendar and receive automated Excel packs." },
    ],
    faqs: [
      {
        question: "Who is Finzola built for?",
        answer: "Finzola is built for organizations that run one or more companies across India and the UAE and require strict maker-approver-finance accountability.",
      },
    ],
    relatedSlugs: ["/about-us/how-it-works", "/about-us/multi-company-architecture", "/about-us/india-and-uae-native-support", "/platform"],
    visualKind: "lifecycle",
  },
  {
    slug: "/about-us/how-it-works",
    title: "How It Works",
    eyebrow: "End-to-End Lifecycle",
    h1: "From Invoice to Payment in Four Accountable Steps",
    lead: "Follow an expense through Submit, Approve, Pay, and Report, with automated checks at every handoff.",
    targetAudience: "Makers, approvers, finance teams, and org admins",
    searchIntent: "Understand Finzola 4-step expense workflow",
    sourceRef: "Finzola Product Overview PDF p. 3",
    keyFacts: [
      { label: "Steps", value: "4 Clear Stages" },
      { label: "Auto-Approval", value: "Limit & Pool Based" },
      { label: "Audit Trail", value: "Full History" },
    ],
    overviewParagraphs: [
      "Every expense inside Finzola follows a deterministic lifecycle: Submit, Approve, Pay, and Report. Nothing disappears in email threads or unverified spreadsheets.",
      "Expenses falling inside a user's personal spend limit and available fund balance can be auto-approved straight to finance, while exceptions route to a designated approver.",
    ],
    capabilitiesTitle: "Stage-by-Stage Execution",
    capabilities: [
      "Step 1 (Submit): Maker uploads invoice, reviews AI-read vendor, tax, and line items, and chooses an approver.",
      "Step 2 (Approve): Approver reviews everything on one screen, approves with finance assignment or rejects with a reason.",
      "Step 3 (Pay): Finance records transaction reference, payment date, and bank proof against Petty Cash or Vendor Pool.",
      "Step 4 (Report): Notifications trigger automatically and numbers update live dashboards, Payment Calendar, and Excel exports.",
    ],
    controlsParagraphs: [
      "Duplicate invoice checks run before creation, invoice age limits block stale bills, and self-approval is prevented on the server.",
    ],
    walkthroughSteps: [
      { step: "Upload Invoice", detail: "PDF, JPG, or PNG invoice parsed by OCR + AI extraction." },
      { step: "Apply TDS & Pool", detail: "Select TDS section and Petty Cash vs. Vendor Payments pool." },
      { step: "Approve & Assign", detail: "Approver verifies net payable and assigns the paying finance user." },
      { step: "Settle & Archive", detail: "Finance attaches payment receipt and marks TDS challan when deposited." },
    ],
    faqs: [
      {
        question: "What happens when an expense is rejected?",
        answer: "Rejecting requires a written reason, which is emailed to the maker so they can correct and resubmit cleanly.",
      },
    ],
    relatedSlugs: ["/capture", "/approvals", "/payments", "/insights"],
    visualKind: "lifecycle",
  },
  {
    slug: "/about-us/multi-company-architecture",
    title: "Multi-Company Architecture",
    eyebrow: "Organization Strategy",
    h1: "Built for Organizations Running More Than One Company",
    lead: "Operate separate legal entities in India, the UAE, or globally under one unified login without mixing ledgers, vendors, or approvals.",
    targetAudience: "Group CFOs, holding companies, and multi-entity controllers",
    searchIntent: "Multi-company expense management software architecture",
    sourceRef: "Finzola Product Overview PDF pp. 3-4, 11, 13",
    keyFacts: [
      { label: "Login", value: "Single Sign-In" },
      { label: "Isolation", value: "Database Row-Level" },
      { label: "Console", value: "Super Admin Unified" },
    ],
    overviewParagraphs: [
      "Multi-entity groups rarely operate with identical roles in every subsidiary. A manager might be an Org Admin in Company A, a Maker for travel reimbursements, and an Approver in Company B.",
      "Finzola mirrors real-world organizational structure: one user account holds independent role assignments per company, with instant switching and strict database isolation.",
    ],
    capabilitiesTitle: "Multi-Entity Capabilities",
    capabilities: [
      "Instant workspace context switcher listing every company and assigned role.",
      "Independent vendor masters, spend limits, fund pools, and notification rules per company.",
      "Cross-company Super Admin console for onboarding, analytics, and global defaults.",
      "Scoped Data Platform API keys able to cover selected companies with select-all controls.",
    ],
    controlsParagraphs: [
      "Every database row belongs to a company ID, ensuring users and API keys only access data from authorized companies.",
    ],
    walkthroughSteps: [
      { step: "Create Entities", detail: "Onboard each legal entity with its country, currency, and fund limits." },
      { step: "Assign Per-Company Roles", detail: "Grant Maker, Approver, Finance, or Org Admin per entity." },
      { step: "Switch Context", detail: "Move between companies in one click with zero re-authentication." },
      { step: "Consolidate Oversight", detail: "Review platform-wide spend trends and exports in Super Admin." },
    ],
    faqs: [
      {
        question: "Can one person hold different roles in two companies?",
        answer: "Yes. Finzola assigns roles per company, and the workspace switcher displays every company and role held.",
      },
    ],
    relatedSlugs: ["/roles/one-login-many-companies", "/platform/workspace-switcher", "/integrations/super-admin-onboarding", "/trust-and-security/company-data-isolation"],
    visualKind: "workspace",
  },
  {
    slug: "/about-us/india-and-uae-native-support",
    title: "India & UAE Native Support",
    eyebrow: "Regional Compliance",
    h1: "Two Tax Systems, Supported Natively in One Platform",
    lead: "Handle Indian GST, 15 TDS sections, IFSC, and UPI alongside UAE VAT, TRN, IBAN, SWIFT/BIC, and AED workflows without custom hacks.",
    targetAudience: "Finance teams operating in India, the UAE, or both corridors",
    searchIntent: "Expense management for India GST TDS and UAE VAT TRN",
    sourceRef: "Finzola Product Overview PDF pp. 3, 5, 8",
    keyFacts: [
      { label: "India", value: "GST · TDS · UPI" },
      { label: "UAE", value: "VAT · TRN · IBAN" },
      { label: "Currencies", value: "INR, AED & More" },
    ],
    overviewParagraphs: [
      "Cross-border India-UAE businesses struggle with expense tools designed only for US receipts. Finzola builds regional tax compliance into invoice reading, vendor onboarding, and finance settlement.",
      "In India, GST numbers auto-fetch registered vendor details, TDS sections calculate net payables, and challan deposits stay separated for filing. In the UAE, TRN, IBAN, and SWIFT/BIC fields power clean VAT invoicing and international transfers.",
    ],
    capabilitiesTitle: "Regional Highlights",
    capabilities: [
      "AI invoice extraction tuned for Indian GST invoices and UAE VAT tax invoices.",
      "India vendor master: GSTIN auto-fetch, PAN, TAN, Account/IFSC, bank branch, and UPI ID.",
      "UAE vendor master: TRN (Tax Registration Number), IBAN, SWIFT/BIC, account holder, AED.",
      "Dedicated TDS payment queue tracking deducted amounts to government challan deposit.",
    ],
    controlsParagraphs: [
      "Country and base currency are established during company onboarding, ensuring every expense, vendor record, and export aligns with regional tax rules.",
    ],
    walkthroughSteps: [
      { step: "Set Country & Currency", detail: "Choose India (INR) or UAE (AED) when creating the company." },
      { step: "Build Vendor Master", detail: "Capture GSTIN/PAN/TAN/IFSC or UAE TRN/IBAN/SWIFT." },
      { step: "Upload Regional Invoices", detail: "OCR extracts GST or VAT tax lines accurately." },
      { step: "Settle & File", detail: "Pay via UPI/bank/IBAN and export TDS or VAT-ready workbooks." },
    ],
    faqs: [
      {
        question: "Does Finzola support currencies beyond INR and AED?",
        answer: "Yes. While India and the UAE have dedicated tax and banking workflows, companies select their base currency and support additional currencies during registration.",
      },
    ],
    relatedSlugs: ["/tax", "/vendors/india-gst-ready-vendors", "/vendors/uae-vat-ready-vendors", "/use-cases/india-uae-operations"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/about-us/product-principles",
    title: "Product Principles",
    eyebrow: "Design Philosophy",
    h1: "Controls Enforced Where They Cannot Be Skipped",
    lead: "Finzola pairs calm, clutter-free interfaces with database-level enforcement so financial discipline scales without slowing down staff.",
    targetAudience: "Auditors, controllers, and engineering evaluators",
    searchIntent: "Finzola expense control and architecture principles",
    sourceRef: "Finzola Product Overview PDF pp. 2, 13",
    keyFacts: [
      { label: "Enforcement", value: "Database Layer" },
      { label: "Communication", value: "Calm & Bundled" },
      { label: "Auditability", value: "100% Traceable" },
    ],
    overviewParagraphs: [
      "Many expense apps put validation only in browser forms and flood inboxes on every button click. Finzola enforces spend limits, fund pools, and self-approval blocks directly inside the database.",
      "At the same time, notifications bundle into calm digests and deep email links drop users into the exact company and role they need.",
    ],
    capabilitiesTitle: "Core Principles",
    capabilities: [
      "Invoice-first capture so staff review extracted data instead of typing manually.",
      "Server-enforced maker-checker separation and fund pool limits.",
      "One email digest per person per company instead of notification fatigue.",
      "Zero compilation overhead through role-shaped dashboards and scheduled Excel reports.",
    ],
    controlsParagraphs: [
      "Every state transition, submit, approve, reject, pay, and TDS deposit, writes to an accountable history and platform activity log.",
    ],
    walkthroughSteps: [
      { step: "Invoice First", detail: "Eliminate manual data entry with OCR + AI cross-checking." },
      { step: "Database Guardrails", detail: "Verify permissions and balances on every backend write." },
      { step: "Calm Alerts", detail: "Bundle updates into 10-minute or instant per-company digests." },
      { step: "Scheduled Clarity", detail: "Push formatted reports straight to stakeholder inboxes." },
    ],
    faqs: [
      {
        question: "Why enforce rules in the database rather than only in the UI?",
        answer: "Database enforcement guarantees that even direct requests or concurrent payments cannot bypass self-approval blocks or exceed available fund balances.",
      },
    ],
    relatedSlugs: ["/trust-and-security", "/trust-and-security/server-side-business-rules", "/notifications/bundled-email-digests", "/insights"],
    visualKind: "security",
  },
  {
    slug: "/about-us/december-2026-edition-overview",
    title: "December 2026 Edition Overview",
    eyebrow: "Capabilities Release",
    h1: "Finzola Expense Manager, December 2026 Capabilities Edition",
    lead: "Explore the complete set of verified capabilities across all 11 sections of the December 2026 Product Overview.",
    targetAudience: "Organizations reviewing current platform capabilities",
    searchIntent: "Finzola December 2026 features and release overview",
    sourceRef: "Finzola Product Overview PDF pp. 1-14",
    keyFacts: [
      { label: "Edition", value: "December 2026" },
      { label: "Pillars", value: "11 Core Sections" },
      { label: "Deployment", value: "Cloud + PWA" },
    ],
    overviewParagraphs: [
      "The December 2026 Capabilities & Features edition documents the complete Finzola workflow from AI invoice reading and multi-company role switching to Data Platform APIs and external webhooks.",
      "Every module on this website directly mirrors the documented platform capabilities without speculative roadmap promises.",
    ],
    capabilitiesTitle: "11 Documented Sections",
    capabilities: [
      "01 Finzola at a glance & 02 Roles & workspaces",
      "03 Capturing expenses & 04 Approvals",
      "05 Finance & payments & 06 Vendor management",
      "07 Insights & reporting & 08 Notifications",
      "09 Platform administration, 10 Integrations & API, and 11 Security & reliability",
    ],
    controlsParagraphs: [
      "Runs on managed cloud infrastructure as an installable Progressive Web App accessible from desktop and mobile browsers.",
    ],
    walkthroughSteps: [
      { step: "Explore Platform", detail: "Review workspace areas from Makers to Super Admin." },
      { step: "Check Tax Fit", detail: "Verify India GST/TDS and UAE VAT/TRN capabilities." },
      { step: "Test Math Tools", detail: "Use Finzola calculators for TDS, GST, VAT, and fund pools." },
      { step: "Register Org", detail: "Submit your organization onboarding request." },
    ],
    faqs: [
      {
        question: "Is there anything to install on local servers?",
        answer: "No. Finzola runs on managed cloud infrastructure and can be added to phones or desktops as an installable PWA.",
      },
    ],
    relatedSlugs: ["/about-us/whats-included-in-finzola", "/platform", "/trust-and-security/managed-cloud-hosting", "/register-organization"],
    visualKind: "lifecycle",
  },
  {
    slug: "/about-us/whats-included-in-finzola",
    title: "What's Included In Finzola",
    eyebrow: "Complete Capability Checklist",
    h1: "Everything Included in One Unified Expense Platform",
    lead: "A transparent checklist of every module, role, tax workflow, report schedule, and API capability built into Finzola.",
    targetAudience: "Procurement and finance evaluation teams",
    searchIntent: "Complete list of Finzola Expense Manager features",
    sourceRef: "Finzola Product Overview PDF pp. 2-13",
    keyFacts: [
      { label: "Modules", value: "11 Core Pillars" },
      { label: "TDS Sections", value: "15 Indian Sections" },
      { label: "Report Schedules", value: "7 Schedules" },
    ],
    overviewParagraphs: [
      "Unlike modular tools that split OCR, approvals, vendor onboarding, and scheduled exports into separate products, Finzola includes the entire expense-to-payment workflow inside one workspace.",
    ],
    capabilitiesTitle: "Included Capabilities Matrix",
    capabilities: [
      "AI invoice reading (GST & VAT), line items, amount-in-words check, and duplicate protection.",
      "5 roles per company, workspace switcher, personal spend limits, and self-approval block.",
      "Payment queue with proof upload, TDS challan tracking, Petty Cash & Vendor payment pools.",
      "India GSTIN auto-fetch + UAE TRN/IBAN vendor master with agreements on file.",
      "Dashboards, Payment Calendar, Excel exports, scheduled emails, API & webhooks.",
    ],
    controlsParagraphs: [
      "Super Admin controls global defaults, onboarding requests, cross-company queues, email templates, SMTP, and cloud file storage from one console.",
    ],
    walkthroughSteps: [
      { step: "Capture", detail: "AI reads invoices and applies TDS section rules." },
      { step: "Approve", detail: "Single-screen decisions and configurable auto-approval." },
      { step: "Pay", detail: "Separate fund pools and attached bank proofs." },
      { step: "Integrate", detail: "Read via Data Platform API or push via external webhooks." },
    ],
    faqs: [
      {
        question: "Are Excel exports and scheduled email reports included?",
        answer: "Yes. Role-formatted Excel exports with dedicated TDS sheets and 7 recurring report schedules are built directly into Finzola.",
      },
    ],
    relatedSlugs: ["/platform", "/pricing", "/register-organization", "/site-map"],
    visualKind: "lifecycle",
  },
  {
    slug: "/about-us/organization-onboarding-overview",
    title: "Organization Onboarding Overview",
    eyebrow: "Getting Started",
    h1: "How Organizations Onboard to Finzola",
    lead: "Register your organization in two steps, await Super Admin approval, or have entities provisioned directly with country, currency, and fund limits.",
    targetAudience: "New organizations and platform Super Admins",
    searchIntent: "How to get started with Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com/register",
    keyFacts: [
      { label: "Registration", value: "2-Step Request" },
      { label: "Approval", value: "Super Admin Review" },
      { label: "Setup", value: "Country & Fund Limits" },
    ],
    overviewParagraphs: [
      "Finzola supports controlled enterprise onboarding. New organizations submit a registration form with their company name, country, base currency, and primary admin account details.",
      "Every request enters the Super Admin queue. Upon approval or rejection, the applicant receives an automatic email notification, and approved organizations are activated immediately.",
    ],
    capabilitiesTitle: "Two Onboarding Paths",
    capabilities: [
      "Self-Service Request: Organizations submit Step 1 (entity & currency) and Step 2 (admin credentials) at /register.",
      "Direct Creation: Super Admins create companies directly with country, currency, and custom fund limits.",
      "Global Defaults Applied: New companies inherit global default petty cash limits and maximum invoice age policies.",
      "Immediate Invite Flow: Org Admins invite Makers, Approvers, and Finance users with per-company spend limits.",
    ],
    controlsParagraphs: [
      "Controlled onboarding ensures platform integrity across multi-company deployments while emailing applicants clearly on every status update.",
    ],
    walkthroughSteps: [
      { step: "Submit Organization Details", detail: "Provide organization name, country, and base currency." },
      { step: "Configure Admin Account", detail: "Enter admin full name, email, and password." },
      { step: "Super Admin Review", detail: "Platform administrator reviews and approves the request." },
      { step: "Configure Workspace", detail: "Set spend limits, vendors, and notification schedules." },
    ],
    faqs: [
      {
        question: "How long does activation take after registering?",
        answer: "Once submitted, the request awaits Super Admin review; an activation email is sent automatically upon approval.",
      },
    ],
    relatedSlugs: ["/register-organization", "/pricing", "/integrations/super-admin-onboarding", "/guides/registering-an-organization"],
    visualKind: "workspace",
  },
  {
    slug: "/register-organization",
    title: "Register Organization",
    eyebrow: "Organization Onboarding",
    h1: "Register Your Organization on Finzola",
    lead: "Prepare your organization registration details across two simple steps and route directly to the live Finzola portal for Super Admin activation.",
    layoutVariant: "onboarding",
    targetAudience: "Company founders, finance heads, and org admins",
    searchIntent: "Register organization on Finzola Expense Manager",
    sourceRef: "finzola.com/register; Finzola Product Overview PDF p. 11",
    keyFacts: [
      { label: "Step 1", value: "Org, Country & Currency" },
      { label: "Step 2", value: "Admin Account Setup" },
      { label: "Activation", value: "Email Confirmation" },
    ],
    overviewParagraphs: [
      "Use the interactive two-step onboarding preview on this page to validate your organization name, country, base currency, and admin account setup before completing registration on the live Finzola application portal.",
    ],
    capabilitiesTitle: "What Happens After Submission",
    capabilities: [
      "Your request appears in the Super Admin Organization Requests queue.",
      "Country and base currency configure regional GST/TDS or UAE VAT/TRN defaults.",
      "Super Admin approval triggers an automated confirmation email to the primary admin.",
      "Default petty cash limits and invoice age rules apply immediately unless customized.",
    ],
    controlsParagraphs: [
      "Existing workspace users can bypass registration and sign in directly with their single Finzola login across all assigned companies.",
    ],
    walkthroughSteps: [
      { step: "Step 1: Organization", detail: "Enter organization name, country, and base currency." },
      { step: "Step 2: Admin Setup", detail: "Enter full name, work email, and secure password (6+ characters)." },
      { step: "Portal Submission", detail: "Finalize registration on https://finzola.com/register." },
      { step: "Email Activation", detail: "Receive confirmation once Super Admin activates your entity." },
    ],
    faqs: [
      {
        question: "Can I add more companies after my first organization is approved?",
        answer: "Yes. Finzola is built for multi-company operations; additional entities can be requested or created by the Super Admin and linked to your single login.",
      },
    ],
    relatedSlugs: ["/about-us/organization-onboarding-overview", "/pricing", "/roles/org-admin-role", "/contact"],
    visualKind: "workspace",
  },
  {
    slug: "/contact",
    title: "Contact",
    eyebrow: "Connect With Finzola",
    h1: "Contact, Onboarding & API Documentation Requests",
    lead: "Reach out for multi-company onboarding guidance, India and UAE configuration questions, or full Data Platform API documentation.",
    layoutVariant: "onboarding",
    targetAudience: "Prospective organizations, developers, and finance leaders",
    searchIntent: "Contact Finzola or request API documentation",
    sourceRef: "Finzola Product Overview PDF p. 12; finzola.com",
    keyFacts: [
      { label: "Onboarding", value: "finzola.com/register" },
      { label: "Workspace Sign-In", value: "finzola.com/login" },
      { label: "API Docs", value: "Available on Request" },
    ],
    overviewParagraphs: [
      "If you are registering a new organization, preparing a BI or accounting integration with the Data Platform API, or planning an India-UAE rollout, use the inquiry builder below or jump straight to the live portal.",
    ],
    capabilitiesTitle: "Verified Channels",
    capabilities: [
      "New Organization Registration via https://finzola.com/register.",
      "Existing User Sign-In via https://finzola.com/login.",
      "Full Data Platform API documentation request (as noted in Product Overview p. 12).",
      "Multi-company setup & external webhook guidance.",
    ],
    controlsParagraphs: [
      "We only list verified portal links and functional inquiry preparation, never unverified phone numbers or placeholder office addresses.",
    ],
    walkthroughSteps: [
      { step: "Select Inquiry Topic", detail: "Choose Onboarding, API Docs, India/UAE Setup, or Webhooks." },
      { step: "Specify Entities", detail: "Indicate how many companies you operate." },
      { step: "Prepare Request", detail: "Validate details and open directly in your email client or register online." },
      { step: "Track Activation", detail: "Receive automated status emails from Finzola." },
    ],
    faqs: [
      {
        question: "How do developers obtain full API documentation?",
        answer: "Select 'Full API Documentation Request' in the inquiry form or coordinate with your Super Admin who provisions Data Platform API keys.",
      },
    ],
    relatedSlugs: ["/contact/organization-onboarding-support", "/contact/api-documentation-request", "/contact/multi-entity-enterprise-inquiries", "/register-organization"],
    visualKind: "api",
  },
  {
    slug: "/contact/organization-onboarding-support",
    title: "Organization Onboarding Support",
    eyebrow: "Onboarding Desk",
    h1: "Guided Onboarding for Multi-Company Teams",
    lead: "Prepare your company hierarchy, country tax settings, petty cash limits, and initial user roles before submitting your organization request.",
    targetAudience: "Org admins setting up new companies",
    searchIntent: "Help setting up a new organization on Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 11",
    keyFacts: [
      { label: "Entities", value: "1 or Many" },
      { label: "Roles", value: "Per-Company" },
      { label: "Limits", value: "2 Fund Pools" },
    ],
    overviewParagraphs: [
      "Preparing a clean checklist before onboarding ensures your Makers, Approvers, and Finance teams can start capturing invoices on day one.",
    ],
    capabilitiesTitle: "Onboarding Checklist",
    capabilities: [
      "Confirm legal entity name, country (India / UAE / other), and base currency.",
      "Define initial monthly Petty Cash limit and company Vendor Payment limit.",
      "Identify Org Admins, Approvers, Makers, and Finance users per entity.",
      "Decide whether Org Admin expenses require separate approval and whether manual AI edits allow auto-approval.",
    ],
    controlsParagraphs: [
      "Super Admins can review registration requests or create companies directly with pre-configured fund limits.",
    ],
    walkthroughSteps: [
      { step: "Prepare Entity List", detail: "List each company name, country, and currency." },
      { step: "Define Spend Limits", detail: "Assign per-person vendor and petty cash auto-approval limits." },
      { step: "Submit Registration", detail: "Complete the 2-step form at /register." },
      { step: "Invite Team", detail: "Add users per role once activated." },
    ],
    faqs: [
      {
        question: "Can global defaults be overridden for specific companies?",
        answer: "Yes. Global petty cash defaults apply to new companies, and Super Admins can set company-specific fund limits and org-admin approval policies.",
      },
    ],
    relatedSlugs: ["/about-us/organization-onboarding-overview", "/register-organization", "/integrations/global-defaults-petty-cash-and-max-invoice-age", "/roles"],
    visualKind: "workspace",
  },
  {
    slug: "/contact/api-documentation-request",
    title: "API Documentation Request",
    eyebrow: "Developer Connectivity",
    h1: "Request Full Data Platform API Documentation",
    lead: "Access detailed schemas, pagination, scope specifications, and webhook payload documentation for your BI, ERP, or data warehouse team.",
    targetAudience: "Developers, data engineers, and BI architects",
    searchIntent: "Request Finzola API gateway documentation",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Endpoint", value: "/functions/v1/api-gateway/*" },
      { label: "Auth", value: "Bearer API Key" },
      { label: "Scopes", value: "7 Data Types" },
    ],
    overviewParagraphs: [
      "As stated in the Finzola Product Overview (Section 10), full API documentation is available on request for teams connecting BI tools, accounting systems, or data warehouses.",
    ],
    capabilitiesTitle: "What the API Covers",
    capabilities: [
      "7 scopes per key: expenses, approvals, finance, vendors, users, organizations, logs.",
      "Multi-company filtering limited strictly to companies authorized on the key.",
      "Hashed key storage with one-time reveal and instant revocation.",
      "External Expense Webhook configuration for inbound expense syncing.",
    ],
    controlsParagraphs: [
      "API keys are generated and managed centrally in the Super Admin Data Platforms console.",
    ],
    code: {
      label: "Sample Finzola API Gateway Call",
      snippet: `GET /functions/v1/api-gateway/expenses\nAuthorization: Bearer <your-api-key>\n\n# 200 OK, scoped to key companies\n[{ "invoice_number": "NL/24-25/0418", "status": "approved" }]`,
    },
    walkthroughSteps: [
      { step: "Identify Target Systems", detail: "List your BI, accounting, or warehouse destinations." },
      { step: "Select Required Scopes", detail: "Choose from expenses, approvals, finance, vendors, users, orgs, logs." },
      { step: "Contact Super Admin", detail: "Request key setup and full API reference docs." },
      { step: "Verify Responses", detail: "Confirm responses match company scope boundaries." },
    ],
    faqs: [
      {
        question: "Can one API key read data across multiple companies?",
        answer: "Yes. Keys support multi-company selection including select-all and deselect-all options.",
      },
    ],
    relatedSlugs: ["/integrations/data-platform-api", "/integrations/scoped-api-keys", "/integrations/external-expense-webhook", "/contact"],
    visualKind: "api",
  },
  {
    slug: "/contact/multi-entity-enterprise-inquiries",
    title: "Multi-Entity Enterprise Inquiries",
    eyebrow: "Group Finance",
    h1: "Multi-Company Rollouts & Cross-Border Finance Inquiries",
    lead: "Plan structured deployments across holding companies, India GST/TDS subsidiaries, and UAE VAT entities with Super Admin oversight.",
    targetAudience: "Group CFOs and shared finance services teams",
    searchIntent: "Enterprise multi-company deployment inquiry for Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Shared Teams", value: "1 Login Across Entities" },
      { label: "Tax", value: "India & UAE Native" },
      { label: "Oversight", value: "Super Admin Console" },
    ],
    overviewParagraphs: [
      "Shared finance services teams often process payments and TDS challans for multiple group companies simultaneously. Finzola lets them switch entities in one click while keeping company rows isolated.",
    ],
    capabilitiesTitle: "Enterprise Rollout Capabilities",
    capabilities: [
      "Cross-company Super Admin approval queue and petty-cash top-up review.",
      "Platform-wide monthly spend trends, category breakdowns, and top submitters.",
      "Whole-company Excel exports and configurable HTML email templates.",
      "Searchable platform-wide login and action activity logs.",
    ],
    controlsParagraphs: [
      "Every company retains its own approval policies, vendor master, and fund limits under centralized Super Admin governance.",
    ],
    walkthroughSteps: [
      { step: "Map Entities", detail: "Inventory Indian and UAE companies needing expense control." },
      { step: "Configure Policies", detail: "Decide org-admin approval toggles and max invoice ages." },
      { step: "Connect Infrastructure", detail: "Configure SMTP email delivery and cloud file storage." },
      { step: "Enable Reporting", detail: "Schedule automated Excel digests to finance leadership." },
    ],
    faqs: [
      {
        question: "Can Super Admins review pending expenses from all companies in one queue?",
        answer: "Yes. The Super Admin console includes a cross-company approvals queue for pending expenses and petty-cash top-up requests.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/use-cases/multi-company-holding-groups", "/about-us/multi-company-architecture", "/contact"],
    visualKind: "workspace",
  },
  {
    slug: "/site-map",
    title: "Site Map",
    eyebrow: "Full Architecture Index",
    h1: "Every Page on Finzola, Organized in One Place",
    lead: "Search, filter, and browse all pages across platform areas, roles, AI capture, approvals, payments, tax compliance, vendors, calculators, and guides.",
    layoutVariant: "directory",
    targetAudience: "All visitors, finance teams, and search crawlers",
    searchIntent: "Browse complete Finzola sitemap directory",
    sourceRef: "Finzola Information Architecture",
    keyFacts: [
      { label: "Categories", value: "17 Topic Hubs" },
      { label: "Calculators", value: "15 Interactive Tools" },
    ],
    overviewParagraphs: [
      "This interactive directory indexes every route across Finzola's 17 verified functional categories so you can jump directly to any specification, calculator, guide, or policy.",
    ],
    capabilitiesTitle: "Directory Highlights",
    capabilities: [
      "Instant client-side filtering by page title, URL slug, or category.",
      "Direct jump pills for all 17 topic areas.",
      "Mirrors /sitemap.xml with zero orphan or broken routes.",
    ],
    controlsParagraphs: [
      "Every page listed is statically generated, metadata-complete, and grounded in Finzola's verified capabilities.",
    ],
    walkthroughSteps: [
      { step: "Filter by Keyword", detail: "Type any topic such as TDS, 194C, UAE, webhook, or petty cash." },
      { step: "Jump by Category", detail: "Click any category chip to scroll directly to its section." },
      { step: "Open Page", detail: "Navigate to any specification or interactive calculator." },
      { step: "Use Command Search", detail: "Press '/' anywhere on the site for instant modal search." },
    ],
    faqs: [
      {
        question: "How are the pages organized?",
        answer: "They are grouped into 17 domain categories aligned strictly to Finzola's verified Expense Manager features, tax workflows, calculators, guides, and policies.",
      },
    ],
    relatedSlugs: ["/platform", "/calculators", "/guides", "/faq"],
    visualKind: "lifecycle",
  },
];

export const MAIN_AND_COMPANY_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("main", t)
);

