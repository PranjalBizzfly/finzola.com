import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/faq",
    title: "FAQ",
    eyebrow: "Answers & Clarification",
    h1: "Frequently Asked Questions About Finzola",
    lead: "Clear, verified answers covering multi-company workspaces, AI invoice capture, approvals, Petty Cash & Vendor pools, India/UAE tax, APIs, and security.",
    layoutVariant: "hub",
    targetAudience: "Evaluators, Org Admins, Makers, Approvers, and Finance",
    searchIntent: "Finzola Expense Manager FAQ",
    sourceRef: "Finzola Product Overview PDF pp. 1-14",
    keyFacts: [
      { label: "FAQ Hubs", value: "5 Topic Groups" },
      { label: "Plans Page", value: "/pricing" },
      { label: "Policies", value: "4 Legal Pages" },
    ],
    overviewParagraphs: [
      "Browse Finzola's complete FAQ hub organized around the four pillars of the platform: AI Invoice Capture, Approvals & Spend Limits, Finance/TDS/Fund Pools, and Multi-Company APIs & Security.",
    ],
    capabilitiesTitle: "FAQ Categories",
    capabilities: [
      "Expense Capture & AI Reading FAQs (GST, VAT, rotated scans, duplicates, age limits).",
      "Approvals & Spend Limits FAQs (auto-approval, manual edits, self-approval blocks).",
      "Finance, TDS & Fund Pools FAQs (proofs, back-dating, challans, top-ups).",
      "Multi-Company, Notifications & API FAQs (workspace switching, digests, webhooks, keys).",
    ],
    controlsParagraphs: [
      "Every answer reflects only verified Finzola Expense Manager capabilities documented in the December 2026 edition.",
    ],
    walkthroughSteps: [
      { step: "Browse by Topic", detail: "Select any specialized FAQ cluster below." },
      { step: "Inspect Guides", detail: "Follow step-by-step instructions where needed." },
      { step: "Review Onboarding", detail: "Check /pricing for organization activation details." },
      { step: "Contact Team", detail: "Use /contact for enterprise or API doc inquiries." },
    ],
    faqs: [
      {
        question: "What is Finzola built for?",
        answer: "Finzola is an expense management platform for organizations running one or more companies, covering invoice capture, approvals, vendor payouts, Petty Cash & Vendor pools, India GST/TDS, UAE VAT/TRN, and scheduled reporting.",
      },
      {
        question: "Do users need separate logins for multiple companies?",
        answer: "No. One login covers every company and role a person holds, with instant workspace switching.",
      },
      {
        question: "Where can organizations register?",
        answer: "Organizations register through /register, which routes to Super Admin approval and email activation.",
      },
    ],
    relatedSlugs: [
      "/faq/faq-expense-capture-and-ai-invoice-reading",
      "/faq/faq-approvals-auto-approval-and-spend-limits",
      "/faq/faq-finance-queue-tds-challans-and-fund-pools",
      "/faq/faq-multi-company-workspaces-digests-and-apis",
    ],
    visualKind: "lifecycle",
  },
  {
    slug: "/faq/faq-expense-capture-and-ai-invoice-reading",
    title: "FAQ: Expense Capture & AI Invoice Reading",
    eyebrow: "Capture FAQs",
    h1: "Questions About AI Invoice Extraction, Tax Entry & Duplicate Checks",
    lead: "Answers on supported file types, rotated scans, Indian GST and UAE VAT reading, duplicate exclusions, and invoice age rules.",
    layoutVariant: "faq",
    targetAudience: "Makers and Org Admins",
    searchIntent: "Finzola AI invoice reading FAQ",
    sourceRef: "Finzola Product Overview PDF pp. 5, 11",
    keyFacts: [
      { label: "Formats", value: "PDF, JPG, JPEG, PNG" },
      { label: "Regions", value: "India GST & UAE VAT" },
      { label: "Guards", value: "Duplicate & Age" },
    ],
    overviewParagraphs: [
      "Everything Makers and finance teams ask before uploading their first invoice batch.",
    ],
    capabilitiesTitle: "Key Capture Facts",
    capabilities: [
      "OCR + AI handles scanned and rotated GST and UAE VAT invoices.",
      "Total is cross-checked against amount written in words.",
      "Duplicate check ignores previously rejected expenses.",
      "Platform-wide maximum invoice age blocks stale invoices.",
    ],
    controlsParagraphs: [
      "Makers confirm all extracted values on a pre-submission review screen.",
    ],
    walkthroughSteps: [
      { step: "Upload", detail: "Attach PDF, JPG, JPEG, or PNG." },
      { step: "Review", detail: "Inspect AI-highlighted fields." },
      { step: "Apply TDS", detail: "Choose TDS section and pool." },
      { step: "Submit", detail: "Pick approver and confirm." },
    ],
    faqs: [
      {
        question: "Can Finzola read rotated or photographed invoices?",
        answer: "Yes. Finzola's OCR + AI extraction reads scanned and rotated Indian GST and UAE VAT invoices.",
      },
      {
        question: "If an expense was rejected, will the duplicate checker block resubmitting that invoice?",
        answer: "No. Rejected expenses are ignored by the duplicate check so corrected invoices resubmit cleanly.",
      },
      {
        question: "Can a Maker select themselves as Approver?",
        answer: "No. Makers pick an authorized approver, never themselves.",
      },
    ],
    relatedSlugs: ["/capture", "/capture/ai-invoice-reading", "/capture/duplicate-invoice-checks"],
    visualKind: "capture",
  },
  {
    slug: "/faq/faq-approvals-auto-approval-and-spend-limits",
    title: "FAQ: Approvals, Auto-Approval & Spend Limits",
    eyebrow: "Approvals FAQs",
    h1: "Questions About Approval Queues, Auto-Approval & Self-Approval Rules",
    lead: "Clarify how personal spend limits, manual-edit rules, Org Admin required approvals, and database checks work.",
    layoutVariant: "faq",
    targetAudience: "Approvers, Org Admins, and Super Admins",
    searchIntent: "Finzola approvals and spend limits FAQ",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 11",
    keyFacts: [
      { label: "Self-Approval", value: "Blocked in DB" },
      { label: "Auto-Approval", value: "Limit + Pool Checked" },
      { label: "Edits Rule", value: "Per Company" },
    ],
    overviewParagraphs: [
      "Detailed answers on how Finzola balances fast auto-approvals with tamper-proof server enforcement.",
    ],
    capabilitiesTitle: "Key Approval Facts",
    capabilities: [
      "Personal spend limits set separately for Vendor Payments and Petty Cash.",
      "Companies choose whether edited AI values still qualify for auto-approval.",
      "Super Admins can require approval for every Org Admin expense per company.",
      "Approvers cannot approve their own submissions (server-enforced).",
    ],
    controlsParagraphs: [
      "Rejecting always requires a reason, which emails automatically to the Maker.",
    ],
    walkthroughSteps: [
      { step: "Check Spend Limit", detail: "Compare against user's personal ceiling." },
      { step: "Check Fund Balance", detail: "Verify pool has remaining funds." },
      { step: "Review on One Screen", detail: "Inspect invoice, TDS, line items, and history." },
      { step: "Assign Finance", detail: "Pick Finance user when approving." },
    ],
    faqs: [
      {
        question: "What happens if an expense is inside a user's spend limit, but AI fields were edited by hand?",
        answer: "Each company configures in Settings whether expenses whose AI-read values were changed manually still qualify for auto-approval.",
      },
      {
        question: "Can an Org Admin self-approve their own expense?",
        answer: "Approvers cannot approve their own submissions, and Super Admins can require every Org Admin submission in a company to route to approval regardless of amount.",
      },
      {
        question: "Can Approvers see expenses assigned to other Approvers?",
        answer: "Standard Approvers see only expenses assigned to them; Org Admins see the whole company.",
      },
    ],
    relatedSlugs: ["/approvals", "/approvals/auto-approval-within-limits", "/approvals/no-self-approval-rule"],
    visualKind: "approval",
  },
  {
    slug: "/faq/faq-finance-queue-tds-challans-and-fund-pools",
    title: "FAQ: Finance Queue, TDS Challans & Fund Pools",
    eyebrow: "Finance FAQs",
    h1: "Questions About Payments, Proofs, TDS Deposits & Petty Cash Top-Ups",
    lead: "Answers on back-dated payments, proof uploads, Petty Cash vs. Vendor Payment limits, and TDS challan reconciliation.",
    layoutVariant: "faq",
    targetAudience: "Finance teams, accountants, and treasurers",
    searchIntent: "Finzola finance queue, TDS challans, and fund pools FAQ",
    sourceRef: "Finzola Product Overview PDF pp. 7-9",
    keyFacts: [
      { label: "Back-Dating", value: "Allowed" },
      { label: "Pool Checks", value: "Re-Checked in DB" },
      { label: "TDS", value: "Challan Ref & Date" },
    ],
    overviewParagraphs: [
      "Practical answers for accounts payable and tax specialists running daily payouts in /finance.",
    ],
    capabilitiesTitle: "Key Finance Facts",
    capabilities: [
      "Search Awaiting Payment and Paid tabs by invoice, vendor, TDS amount, or section.",
      "Back-dated payment dates are allowed alongside transaction ref and proof receipt.",
      "Dedicated TDS tab tracks challan reference and deposit date cleanly.",
      "Database re-checks fund pool balances at the exact moment of payment.",
    ],
    controlsParagraphs: [
      "Finance can reject an approved expense with a reason before marking it paid.",
    ],
    walkthroughSteps: [
      { step: "Work Queue", detail: "Highlight urgent payouts first." },
      { step: "Verify Pool", detail: "Confirm balance or raise Petty Cash top-up." },
      { step: "Attach Proof", detail: "Save transaction ref, date, and receipt." },
      { step: "Log Challans", detail: "Mark TDS deposited with challan number." },
    ],
    faqs: [
      {
        question: "Can Finance record a bank transfer executed on an earlier date?",
        answer: "Yes. Finzola explicitly allows recording back-dated payment dates with transaction reference and proof.",
      },
      {
        question: "Who reviews Petty Cash top-up requests?",
        answer: "Finance or an Approver raises the top-up request with amount and reason, and the Super Admin reviews it.",
      },
      {
        question: "What happens if a Vendor Payment exceeds available pool balance?",
        answer: "Finzola blocks the approval or payment and displays a clear message showing what balance is available.",
      },
    ],
    relatedSlugs: ["/payments", "/platform/tds-payments-tab", "/tax/tds-challan-and-deposits"],
    visualKind: "payment",
  },
  {
    slug: "/faq/faq-multi-company-workspaces-digests-and-apis",
    title: "FAQ: Multi-Company Workspaces, Digests & APIs",
    eyebrow: "Platform & API FAQs",
    h1: "Questions About Multi-Company Switching, Email Digests, APIs & Security",
    lead: "Answers covering single-login switching, 10-minute email digests, scoped Data Platform API keys, external webhooks, and PWA installation.",
    layoutVariant: "faq",
    targetAudience: "Super Admins, developers, and multi-entity users",
    searchIntent: "Finzola multi-company, API, webhook, and PWA FAQ",
    sourceRef: "Finzola Product Overview PDF pp. 4, 10-13",
    keyFacts: [
      { label: "Login", value: "1 Account, Many Entities" },
      { label: "API Keys", value: "Hashed & 7 Scopes" },
      { label: "Webhooks", value: "Per-Company Sync" },
    ],
    overviewParagraphs: [
      "Everything technical teams and multi-entity administrators ask about Finzola connectivity and isolation.",
    ],
    capabilitiesTitle: "Key Architecture Facts",
    capabilities: [
      "One login switches between all assigned companies and roles instantly.",
      "Deep links in emails land straight into the exact company and role.",
      "API keys are shown once, stored as secure hash, and scoped by data type and company.",
      "Installable PWA works on phones, tablets, and desktops with automatic updates.",
    ],
    controlsParagraphs: [
      "All controls live inside the database itself for consistent protection.",
    ],
    walkthroughSteps: [
      { step: "Switch Entities", detail: "Use workspace switcher or email Open links." },
      { step: "Configure Digests", detail: "Pick instant or 10-minute email batching." },
      { step: "Provision API/Webhook", detail: "Create scoped keys or company webhooks." },
      { step: "Install PWA", detail: "Add Finzola to phone or desktop home screen." },
    ],
    faqs: [
      {
        question: "Can one Data Platform API key access multiple companies?",
        answer: "Yes. Keys support multi-company selection (with select-all / deselect-all) and limit every response strictly to allowed companies.",
      },
      {
        question: "Where are webhook-synced expenses shown?",
        answer: "Synced external expenses are listed separately inside /external-data, and webhook connections can be revoked anytime.",
      },
      {
        question: "How are passwords reset and login emails changed?",
        answer: "Password resets use one-time codes (OTP) sent by email, password changes are confirmed by email, and login emails can only be changed by the Super Admin.",
      },
    ],
    relatedSlugs: ["/integrations", "/trust-and-security", "/notifications"],
    visualKind: "api",
  },
  {
    slug: "/pricing",
    title: "Pricing",
    eyebrow: "Transparent Onboarding",
    h1: "Organization Onboarding, Provisioning & Platform Configuration",
    lead: "Finzola does not publish generic off-the-shelf pricing tiers online, new organizations register via /register-organization or onboard directly through Super Admin setup.",
    targetAudience: "Prospective organizations, CFOs, and procurement teams",
    searchIntent: "Finzola pricing, plans, and organization onboarding model",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com/register (no public pricing tiers published)",
    keyFacts: [
      { label: "Public Pricing", value: "Not Published" },
      { label: "Onboarding", value: "Request or Direct Setup" },
      { label: "Included", value: "All 11 Core Pillars" },
    ],
    overviewParagraphs: [
      "In accordance with Finzola's verified public product documentation and live portal (finzola.com), subscription dollar/rupee tiers are not publicly listed. Rather than inventing unverified numbers, this page documents the exact verified onboarding model.",
      "Organizations request platform access via the 2-step registration form (/register-organization) or are created directly by a Super Admin with tailored country, currency, and fund pool limits.",
    ],
    capabilitiesTitle: "How Provisioning Works",
    capabilities: [
      "Submit your Organization Name, Country, Base Currency, and Admin Account at /register.",
      "Super Admin reviews the request and emails activation confirmation upon approval.",
      "Multi-company groups configure Petty Cash and Vendor Payment limits per entity.",
      "Includes full access to AI OCR, 5 roles, India/UAE tax workflows, Payment Calendar, Excel exports, and APIs.",
    ],
    controlsParagraphs: [
      "Need custom multi-company onboarding details or full API documentation? Use our Contact & Enterprise Inquiries form.",
    ],
    walkthroughSteps: [
      { step: "Register Request", detail: "Complete 2-step form at /register." },
      { step: "Super Admin Review", detail: "Platform team reviews entity & region." },
      { step: "Set Fund Limits", detail: "Configure monthly Petty Cash & Vendor pools." },
      { step: "Launch Workspace", detail: "Sign in at finzola.com/login and invite team." },
    ],
    faqs: [
      {
        question: "Why are public per-seat dollar or rupee prices not listed on this page?",
        answer: "Neither the official December 2026 Product Overview nor finzola.com publishes fixed public pricing tiers; Finzola onboards organizations via registration request and Super Admin activation.",
      },
      {
        question: "Are all 11 capability areas part of the Finzola Expense Manager platform?",
        answer: "Yes. The December 2026 Product Overview documents AI capture, 5 roles, approvals, finance queues, India/UAE vendors, insights, digests, Super Admin, Data API, webhooks, and security.",
      },
    ],
    relatedSlugs: ["/register-organization", "/about-us/organization-onboarding-overview", "/contact/multi-entity-enterprise-inquiries", "/about-us/whats-included-in-finzola"],
    visualKind: "workspace",
  },
  {
    slug: "/legal/privacy",
    title: "Privacy",
    eyebrow: "Legal & Policies",
    h1: "How Finzola Handles Organization, Invoice & User Data",
    lead: "Overview of company-scoped data isolation, stored invoices, vendor records, email notifications, and controlled credential policies.",
    layoutVariant: "legal",
    targetAudience: "Legal, compliance, and Org Admins",
    searchIntent: "Finzola privacy and data handling policy",
    sourceRef: "Finzola Product Overview PDF pp. 11-13",
    keyFacts: [
      { label: "Isolation", value: "Per Company Row" },
      { label: "Credentials", value: "Hashed API Keys & OTP" },
      { label: "Static Site", value: "No Ad Trackers" },
    ],
    overviewParagraphs: [
      "Finzola Expense Manager stores organization profiles, user roles, uploaded invoices, payment proofs, vendor tax/bank details, and activity logs strictly scoped to each authorized company in the database.",
      "On this informational website, interactive calculators run locally in your browser without transmitting invoice inputs to third-party ad networks.",
    ],
    capabilitiesTitle: "Verified Data Handling Practices",
    capabilities: [
      "Every database row belongs to a specific company and returns only to authorized members.",
      "Uploaded invoices, vendor agreements, and payment proofs reside in Super-Admin-configured cloud storage.",
      "API keys are shown once and stored solely as secure cryptographic hashes.",
      "Login email modifications are restricted exclusively to Super Admins, with OTP resets and password-change confirmations.",
    ],
    controlsParagraphs: [
      "For formal organization-specific data governance questions, reach out through /contact/enterprise-inquiries.",
    ],
    walkthroughSteps: [
      { step: "Scope by Company", detail: "Keep every entity's records isolated." },
      { step: "Control Access", detail: "Assign least-privilege roles per user." },
      { step: "Secure Keys", detail: "Issue hashed scoped keys and revoke anytime." },
      { step: "Audit Activity", detail: "Review logins and actions in /logs." },
    ],
    faqs: [
      {
        question: "Do calculator inputs entered on this website get stored on a server?",
        answer: "No. All calculator math runs locally in your browser.",
      },
    ],
    relatedSlugs: ["/legal/terms", "/legal/data-isolation-policy", "/trust-and-security/company-data-isolation"],
    visualKind: "security",
  },
  {
    slug: "/legal/terms",
    title: "Terms",
    eyebrow: "Legal & Policies",
    h1: "Platform Usage Terms & Financial Calculator Disclaimer",
    lead: "Clarifies the boundary between Finzola's operational expense tooling, educational guides, and legal tax or accounting advice.",
    layoutVariant: "legal",
    targetAudience: "All visitors and organization admins",
    searchIntent: "Finzola terms of use and calculator disclaimer",
    sourceRef: "Finzola Product Overview PDF pp. 1-14; Prompt accuracy policy",
    keyFacts: [
      { label: "Calculators", value: "Operational Reference" },
      { label: "Guides", value: "Educational Only" },
      { label: "Onboarding", value: "Super Admin Approved" },
    ],
    overviewParagraphs: [
      "Content across Finzola's guides, glossary, and interactive calculators is provided strictly for operational clarity and educational reference regarding Finzola Expense Manager workflows.",
      "Neither the calculators nor the tax workflow documentation constitute personalized tax, legal, or legal accounting advice. Always verify GST, TDS, and UAE VAT filings with qualified tax professionals.",
    ],
    capabilitiesTitle: "Key Terms Principles",
    capabilities: [
      "Organization accounts activate only upon Super Admin review or direct setup.",
      "Users must adhere to their company's assigned role permissions and spend limits.",
      "Interactive calculators reflect standard formulas using user-supplied rates and amounts.",
    ],
    controlsParagraphs: [
      "Platform administration reserves authority to approve, reject, or revoke access credentials to safeguard multi-company integrity.",
    ],
    walkthroughSteps: [
      { step: "Review Scope", detail: "Distinguish educational guides from legal tax counsel." },
      { step: "Verify Rates", detail: "Confirm applicable TDS/GST/VAT percentages before filing." },
      { step: "Use Authorized Access", detail: "Operate solely within assigned companies." },
      { step: "Preserve Proofs", detail: "Maintain official invoices and challans." },
    ],
    faqs: [
      {
        question: "Do Finzola's TDS and VAT calculators replace professional tax advice?",
        answer: "No. They provide accurate operational calculations based on user inputs and Finzola formulas, not personalized tax or legal advice.",
      },
    ],
    relatedSlugs: ["/legal/privacy", "/legal/data-isolation-policy", "/calculators"],
    visualKind: "security",
  },
  {
    slug: "/legal/data-isolation-policy",
    title: "Data Isolation Policy",
    eyebrow: "Legal & Policies",
    h1: "Security Controls & Database Isolation Policy",
    lead: "Formal summary of Finzola's database-enforced isolation, server-side business rules, duplicate guards, and credential protections.",
    layoutVariant: "legal",
    targetAudience: "Security reviewers, legal teams, and Org Admins",
    searchIntent: "Finzola security and data isolation policy",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Isolation", value: "Database Row Level" },
      { label: "Business Rules", value: "Server & DB Checked" },
      { label: "Keys", value: "Hashed & Scoped" },
    ],
    overviewParagraphs: [
      "Finzola enforces security boundaries directly inside the database layer so both UI actions and external requests meet identical checks.",
    ],
    capabilitiesTitle: "Enforced Technical Controls",
    capabilities: [
      "Company data isolation on every row.",
      "Server-side enforcement of approver rights, self-approval blocks, auto-approval rules, and fund pool balances.",
      "Duplicate invoice prevention prior to record creation.",
      "OTP password resets, email confirmations, Super-Admin-locked email changes, and hashed API keys.",
    ],
    controlsParagraphs: [
      "Only verified controls documented in the Finzola Product Overview are stated here.",
    ],
    walkthroughSteps: [
      { step: "Row Isolation", detail: "Separate every entity's records in database." },
      { step: "Verify Rules", detail: "Check approvals and pool limits on server." },
      { step: "Audit Trail", detail: "Log logins, actions, and approval history." },
      { step: "Revoke Fast", detail: "Revoke API keys or webhooks instantaneously." },
    ],
    faqs: [
      {
        question: "Where do Finzola's security and business rule checks run?",
        answer: "Inside the server and database itself, not solely in browser screens.",
      },
    ],
    relatedSlugs: ["/trust-and-security", "/trust-and-security/company-data-isolation", "/trust-and-security/server-side-business-rules"],
    visualKind: "security",
  },
  {
    slug: "/legal/pwa-and-storage-notice",
    title: "PWA & Storage Notice",
    eyebrow: "Legal & Policies",
    h1: "How Finzola Uses Browser Storage & Progressive Web App Caching",
    lead: "Details on theme preference storage, PWA installability, standalone launch mode, and clean session handling.",
    layoutVariant: "legal",
    targetAudience: "All users and IT administrators",
    searchIntent: "Finzola PWA and browser storage notice",
    sourceRef: "Finzola Product Overview PDF p. 13; manifest.webmanifest",
    keyFacts: [
      { label: "Display", value: "Standalone PWA" },
      { label: "Updates", value: "Automatic" },
      { label: "Preferences", value: "Local Theme Storage" },
    ],
    overviewParagraphs: [
      "This website stores only essential local preferences (such as your selected light or dark visual theme) and runs interactive calculators strictly on-device.",
      "The live Finzola Expense Manager application uses Progressive Web App manifests and service workers so users can install it to phones and desktops with automatic updates.",
    ],
    capabilitiesTitle: "Browser & PWA Details",
    capabilities: [
      "Light/Dark theme choice saved locally (`finzola-theme`).",
      "Installable standalone app experience across mobile and desktop OSes.",
      "Automatic application updates without manual reinstallation.",
    ],
    controlsParagraphs: [
      "Zero third-party ad trackers or unrelated marketing pixels operate on this site.",
    ],
    walkthroughSteps: [
      { step: "Choose Theme", detail: "Toggle light or dark mode anytime in header." },
      { step: "Install PWA", detail: "Add finzola.com app to home screen." },
      { step: "Auto-Update", detail: "Receive latest features automatically." },
      { step: "Clear Anytime", detail: "Manage site storage via standard browser settings." },
    ],
    faqs: [
      {
        question: "Does Finzola use advertising trackers?",
        answer: "No. Local browser storage is limited strictly to functional preferences such as theme mode and PWA operation.",
      },
    ],
    relatedSlugs: ["/trust-and-security/installable-pwa-app", "/legal/privacy", "/platform/installable-pwa-and-multi-device-experience"],
    visualKind: "lifecycle",
  },
];

export const FAQ_LEGAL_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("faq", t)
);

