import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/trust-and-security",
    title: "Trust & Security",
    eyebrow: "11 / Security & Reliability",
    h1: "Rules Enforced Where They Cannot Be Skipped",
    lead: "Finzola's controls live inside the database itself, not only in screen validation, protecting multi-company isolation, business rules, duplicate detection, and API access.",
    layoutVariant: "hub",
    targetAudience: "Security reviewers, CFOs, and auditors",
    searchIntent: "Finzola security, data isolation, and reliability architecture",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Isolation", value: "Row-Level Company" },
      { label: "Rules", value: "Database Enforced" },
      { label: "Deployment", value: "Cloud Hosted + PWA" },
    ],
    overviewParagraphs: [
      "Even a request sent outside the browser app encounters the exact same checks inside Finzola's database layer. Company data stays strictly isolated, self-approvals are blocked, and fund limits cannot be bypassed.",
      "Notice: We document only Finzola's verified technical controls and never invent unverified external certifications.",
    ],
    capabilitiesTitle: "Six Core Security & Reliability Pillars",
    capabilities: [
      "Company data isolation: Every row belongs to a company and queries only return authorized companies.",
      "Server-side business rules: Approval rights, auto-approval, fund balances, and self-approval checked in DB.",
      "Duplicate protection: Invoices already submitted are flagged before creating a second expense.",
      "Accountable history, OTP/email security, and hashed scoped API access.",
    ],
    controlsParagraphs: [
      "Runs on managed cloud infrastructure as a responsive web and installable Progressive Web App across phones, tablets, and desktops.",
    ],
    walkthroughSteps: [
      { step: "Isolate Rows", detail: "Scope every database record by company ID." },
      { step: "Enforce Rules in DB", detail: "Validate roles, self-approval, and pool limits server-side." },
      { step: "Log Every Action", detail: "Write approval history and platform activity logs." },
      { step: "Protect Credentials", detail: "Use OTP resets, Super Admin email locks, and hashed API keys." },
    ],
    faqs: [
      {
        question: "What happens if someone attempts an action outside the standard UI screens?",
        answer: "Finzola's controls live in the database itself, so even requests made outside the app meet the exact same checks.",
      },
    ],
    relatedSlugs: ["/trust-and-security/company-data-isolation", "/trust-and-security/server-side-business-rules", "/trust-and-security/duplicate-invoice-protection", "/trust-and-security/secure-api-access-architecture"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/company-data-isolation",
    title: "Company Data Isolation",
    eyebrow: "Multi-Tenant Security",
    h1: "Database Row-Level Company Isolation on Every Query",
    lead: "Every row of data belongs to a company, and the database only returns rows from companies the signed-in person belongs to.",
    targetAudience: "Security architects and multi-company controllers",
    searchIntent: "How Finzola isolates multi-company data",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Boundary", value: "Every Database Row" },
      { label: "Scope", value: "Authorized Companies Only" },
      { label: "API", value: "Key-Scoped Filtering" },
    ],
    overviewParagraphs: [
      "Multi-company software fails catastrophically if one subsidiary sees another entity's invoices or vendor bank details. In Finzola, company ownership is enforced directly on database rows.",
    ],
    capabilitiesTitle: "Isolation Guarantees",
    capabilities: [
      "Every expense, vendor, approval, payment, and log row is tagged to a company.",
      "Database only returns rows matching companies the authenticated user belongs to.",
      "API gateway keys enforce identical company-scoped boundaries on every response.",
    ],
    controlsParagraphs: [
      "Switching workspaces changes your active company context cleanly without cross-contaminating queries.",
    ],
    walkthroughSteps: [
      { step: "Authenticate User", detail: "Verify session identity." },
      { step: "Check Company Membership", detail: "Confirm user belongs to active company." },
      { step: "Filter DB Rows", detail: "Database returns strictly matching company rows." },
      { step: "Verify API Scope", detail: "Data API enforces key's allowed company list." },
    ],
    faqs: [
      {
        question: "If a user belongs to Company A and Company B, can Company A users see Company B vendors?",
        answer: "No. Every vendor and expense row belongs to one company, and users only see data from companies they belong to.",
      },
    ],
    relatedSlugs: ["/trust-and-security/server-side-business-rules", "/about-us/multi-company-architecture", "/integrations/multi-company-api-key-scoping"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/server-side-business-rules",
    title: "Server-Side Business Rules",
    eyebrow: "Tamper-Proof Controls",
    h1: "Who May Approve, Auto-Approve, or Pay Checked in the Database",
    lead: "Role permissions, auto-approval eligibility, fund balances, and self-approval blocks are verified in the database on every change.",
    targetAudience: "Security engineers and internal auditors",
    searchIntent: "Server-side business rule enforcement in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6-7, 13",
    keyFacts: [
      { label: "Checked Rules", value: "Roles, Limits, Balances" },
      { label: "Timing", value: "On Every Change" },
      { label: "Layer", value: "Database & Server" },
    ],
    overviewParagraphs: [
      "Frontend-only validation can be bypassed with browser dev tools or crafted HTTP calls. Finzola encodes core financial governance inside backend and database checks.",
    ],
    capabilitiesTitle: "Database-Checked Rules",
    capabilities: [
      "Who may approve or execute payments in a company.",
      "Whether an expense qualifies for auto-approval (spend limits + manual-edit policy).",
      "Available balances on Petty Cash and Vendor Payment fund pools.",
      "Strict self-approval prohibition.",
    ],
    controlsParagraphs: [
      "Guarantees consistent enforcement across browser UI, mobile PWA, and external webhook ingestion.",
    ],
    walkthroughSteps: [
      { step: "Submit Mutation", detail: "User triggers submit, approve, or pay." },
      { step: "Run DB Rules", detail: "Database verifies role, self-rule, and balance." },
      { step: "Reject Violations", detail: "Invalid requests fail with clear reason." },
      { step: "Commit & Audit", detail: "Valid changes persist and write history." },
    ],
    faqs: [
      {
        question: "What specific rules are checked in the database on every change?",
        answer: "Who may approve or pay, auto-approval eligibility, fund balances, and self-approval limits.",
      },
    ],
    relatedSlugs: ["/approvals/no-self-approval-rule", "/payments/database-fund-verification", "/roles/server-side-permission-enforcement"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/duplicate-invoice-protection",
    title: "Duplicate Invoice Protection",
    eyebrow: "Double-Pay Prevention",
    h1: "Flag Submitted Invoices Before a Second Expense Is Created",
    lead: "Stop the same supplier bill from being entered or paid twice while safely ignoring previously rejected submissions.",
    targetAudience: "Finance, Approvers, and auditors",
    searchIntent: "Duplicate invoice protection in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 13",
    keyFacts: [
      { label: "Timing", value: "Before Creation" },
      { label: "Exceptions", value: "Rejected Ignored" },
      { label: "Goal", value: "Never Pay Twice" },
    ],
    overviewParagraphs: [
      "Accidental duplicate bill entry is one of the most common sources of accounts payable leakage. Finzola checks submitted invoices automatically before creating a duplicate expense.",
    ],
    capabilitiesTitle: "Duplicate Prevention Mechanics",
    capabilities: [
      "Flags matching invoice numbers before a second expense enters approval.",
      "Ignores rejected records so legitimate corrections resubmit smoothly.",
      "Reinforced across capture validation and security controls.",
    ],
    controlsParagraphs: [
      "Combines with maximum invoice age rules to keep incoming payables clean.",
    ],
    walkthroughSteps: [
      { step: "Extract Invoice No.", detail: "AI reads invoice identifier from document." },
      { step: "Check Company Records", detail: "Scan non-rejected submissions." },
      { step: "Flag Duplicate", detail: "Block duplicate submission before review." },
      { step: "Protect Cash", detail: "Prevent double vendor payment." },
    ],
    faqs: [
      {
        question: "Can the same vendor invoice number be submitted after a prior rejection?",
        answer: "Yes. Finzola explicitly ignores rejected expenses when checking for duplicates.",
      },
    ],
    relatedSlugs: ["/capture/duplicate-invoice-checks", "/capture/resubmitting-rejected-expenses-cleanly"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/accountable-approval-history",
    title: "Accountable Approval History",
    eyebrow: "Transaction Auditability",
    h1: "Permanent Approval History on Every Expense Record",
    lead: "Every expense retains a complete record of who submitted, approved, rejected, or paid it, and exactly when each action occurred.",
    targetAudience: "Auditors, Org Admins, and Finance",
    searchIntent: "Expense approval audit history in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6, 13",
    keyFacts: [
      { label: "Recorded", value: "Who & When" },
      { label: "Visible On", value: "Approval & Detail Views" },
      { label: "Includes", value: "Rejection Reasons" },
    ],
    overviewParagraphs: [
      "Accountability requires knowing more than current status. Finzola attaches an immutable chronological history directly to every expense from first upload through final proof.",
    ],
    capabilitiesTitle: "History Coverage",
    capabilities: [
      "Maker submission timestamp and initial routing.",
      "Approver sign-off or required rejection reason.",
      "Finance payout reference, date, and attached proof.",
    ],
    controlsParagraphs: [
      "Complements searchable company and platform activity logs.",
    ],
    walkthroughSteps: [
      { step: "Open /expenses/:id", detail: "Select any active or settled expense." },
      { step: "Inspect Approval Log", detail: "Review every action and actor." },
      { step: "Cross-Check Proofs", detail: "Inspect attached PDF and receipt." },
      { step: "Export for Audit", detail: "Download Finance or full-company Excel." },
    ],
    faqs: [
      {
        question: "Can Approvers see prior history before clicking Approve?",
        answer: "Yes. Full approval history displays directly on the single-screen approval view.",
      },
    ],
    relatedSlugs: ["/trust-and-security/audit-logs-for-logins-and-actions", "/platform/expense-detail-record"],
    visualKind: "approval",
  },
  {
    slug: "/trust-and-security/audit-logs-for-logins-and-actions",
    title: "Audit Logs For Logins & Actions",
    eyebrow: "Audit Logging",
    h1: "Searchable Logs of Logins & Significant Actions Across Companies",
    lead: "Track authentication events, user updates, policy changes, and administrative actions inside /logs and /super-admin/logs.",
    targetAudience: "Org Admins, Super Admins, and security auditors",
    searchIntent: "Activity audit logs in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 11, 13; finzola.com /logs",
    keyFacts: [
      { label: "Company Route", value: "/logs" },
      { label: "Admin Route", value: "/super-admin/logs" },
      { label: "API Scope", value: "logs" },
    ],
    overviewParagraphs: [
      "Beyond individual invoice histories, Org Admins and Super Admins need a searchable timeline of logins and significant system actions across each company and the whole platform.",
    ],
    capabilitiesTitle: "Log Capabilities",
    capabilities: [
      "Records user logins and significant workspace actions.",
      "Searchable interface for rapid audit investigation.",
      "Accessible programmatically through the Data Platform API 'logs' scope.",
    ],
    controlsParagraphs: [
      "Company logs stay strictly isolated to that entity's Org Admins, while Super Admins oversee platform-wide logs.",
    ],
    walkthroughSteps: [
      { step: "Open Logs", detail: "Visit /logs or /super-admin/logs." },
      { step: "Search Events", detail: "Filter by user, action, or timeframe." },
      { step: "Review Activity", detail: "Verify policy updates and logins." },
      { step: "Stream via API", detail: "Ingest logs scope into external monitoring if needed." },
    ],
    faqs: [
      {
        question: "What events appear in Finzola's activity logs?",
        answer: "Logins and significant actions across each company and the overall platform.",
      },
    ],
    relatedSlugs: ["/platform/company-and-platform-activity-logs", "/trust-and-security/accountable-approval-history", "/integrations/vendors-users-organizations-and-logs-api-scopes"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/otp-and-account-security",
    title: "OTP & Account Security",
    eyebrow: "Credential Protection",
    h1: "One-Time Reset Codes, Email Confirmations & Admin-Locked Email Updates",
    lead: "Protect user accounts with email OTP password resets, automatic password change confirmations, and Super-Admin-only login email updates.",
    targetAudience: "All users and security admins",
    searchIntent: "Password reset and account security in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Reset", value: "Email One-Time Code" },
      { label: "Change Alert", value: "Email Confirmation" },
      { label: "Email Swap", value: "Super Admin Only" },
    ],
    overviewParagraphs: [
      "Because one Finzola account often holds approval or finance rights across multiple companies, account recovery and credential updates enforce strict verification.",
    ],
    capabilitiesTitle: "Account Safeguards",
    capabilities: [
      "Password resets use one-time codes (OTP) sent to the verified login email.",
      "Password changes automatically dispatch confirmation emails.",
      "Login email addresses can only be updated by a Super Admin.",
    ],
    controlsParagraphs: [
      "Security and account emails always send automatically without waiting in 10-minute digest batches.",
    ],
    walkthroughSteps: [
      { step: "Request Reset", detail: "Receive one-time code via verified email." },
      { step: "Update Password", detail: "Set new password (6+ chars minimum)." },
      { step: "Receive Confirmation", detail: "Verify automatic security confirmation email." },
      { step: "Email Updates", detail: "Contact Super Admin for corporate email transitions." },
    ],
    faqs: [
      {
        question: "Can a user change their own login email inside profile settings?",
        answer: "No. For security across multi-company roles, login emails are changed only by the Super Admin.",
      },
    ],
    relatedSlugs: ["/roles/controlled-login-email-governance", "/notifications/automated-welcome-password-and-account-emails"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/secure-api-access-architecture",
    title: "Secure API Access Architecture",
    eyebrow: "Integration Security",
    h1: "Hashed, Scoped & Instantly Revocable API Credentials",
    lead: "Connect BI tools and accounting systems safely with keys hashed at rest, scoped by data type and company, and revocable on demand.",
    targetAudience: "Security teams and integration developers",
    searchIntent: "How Finzola secures Data Platform API keys",
    sourceRef: "Finzola Product Overview PDF pp. 12-13",
    keyFacts: [
      { label: "Rest Storage", value: "Cryptographic Hash" },
      { label: "Authorization", value: "Scope + Company" },
      { label: "Revocation", value: "Instant" },
    ],
    overviewParagraphs: [
      "Finzola's Data Platform API enforces defense in depth: hashed keys prevent secret leaks, seven data scopes limit blast radius, and company filtering guarantees responses stay inside authorized boundaries.",
    ],
    capabilitiesTitle: "API Security Controls",
    capabilities: [
      "API keys displayed once on creation and hashed in storage.",
      "Scoped across 7 selectable resource categories.",
      "Limited to explicitly selected companies on every response.",
      "Instant revocation from the Super Admin console.",
    ],
    controlsParagraphs: [
      "External inbound webhooks likewise carry per-company keys and instant revocation.",
    ],
    walkthroughSteps: [
      { step: "Issue Scoped Key", detail: "Limit to needed data types and companies." },
      { step: "Use Bearer Auth", detail: "Send over HTTPS to /api-gateway/*." },
      { step: "Monitor Logs", detail: "Audit access via logs scope." },
      { step: "Revoke Anytime", detail: "Disable keys immediately when rotating tools." },
    ],
    faqs: [
      {
        question: "Are API keys stored in plain text so admins can look them up later?",
        answer: "No. API keys are shown once and stored only as a secure hash.",
      },
    ],
    relatedSlugs: ["/integrations/api-key-hashing-one-time-display-and-instant-revocation", "/integrations/scoped-api-keys"],
    visualKind: "api",
  },
  {
    slug: "/trust-and-security/works-cleanly-on-phones-tablets-and-desktops",
    title: "Works Cleanly On Phones, Tablets & Desktops",
    eyebrow: "Cross-Device Reliability",
    h1: "Responsive Financial Tables & Workflows on Any Screen Size",
    lead: "Approve invoices, review line items, and search payment queues smoothly on mobile phones, tablets, laptops, and desktop monitors.",
    targetAudience: "Mobile approvers and distributed staff",
    searchIntent: "Mobile and tablet compatibility of Finzola",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Devices", value: "Phones, Tablets, Desktop" },
      { label: "Tables", value: "Clean Horizontal Scroll" },
      { label: "PWA", value: "Installable" },
    ],
    overviewParagraphs: [
      "Dense expense tables often break mobile screens. Finzola builds responsive layouts where tables scroll cleanly on small viewports without hiding critical tax or invoice numbers.",
    ],
    capabilitiesTitle: "Multi-Device Design",
    capabilities: [
      "Responsive layout across phones, tablets, and wide monitors.",
      "Tables engineered to scroll cleanly on narrow displays.",
      "Fast invoice photo capture from mobile cameras.",
    ],
    controlsParagraphs: [
      "Identical server security and company isolation apply regardless of screen size.",
    ],
    walkthroughSteps: [
      { step: "Open on Phone", detail: "Launch finzola.com or installed PWA." },
      { step: "Review Tables", detail: "Scroll cleanly across invoice & TDS columns." },
      { step: "Tap Open Links", detail: "Jump straight from mobile email digests." },
      { step: "Approve Anywhere", detail: "Keep payouts moving on the go." },
    ],
    faqs: [
      {
        question: "Do financial tables lose columns on mobile screens?",
        answer: "Tables are engineered to scroll cleanly on small screens so every figure stays readable.",
      },
    ],
    relatedSlugs: ["/trust-and-security/installable-pwa-app", "/platform/installable-pwa-and-multi-device-experience"],
    visualKind: "lifecycle",
  },
  {
    slug: "/trust-and-security/installable-pwa-app",
    title: "Installable PWA App",
    eyebrow: "Zero-Friction App",
    h1: "Add Finzola to Any Phone or Desktop Home Screen",
    lead: "Launch Finzola like a native standalone app with automatic silent updates, no app-store approvals or IT packaging required.",
    targetAudience: "All Finzola users and IT teams",
    searchIntent: "Install Finzola PWA on phone or desktop",
    sourceRef: "Finzola Product Overview PDF p. 13; manifest.webmanifest",
    keyFacts: [
      { label: "Install", value: "Home Screen / Desktop" },
      { label: "Updates", value: "Automatic Self-Update" },
      { label: "Mode", value: "Standalone Display" },
    ],
    overviewParagraphs: [
      "Finzola ships with a verified PWA manifest (`FINZOLA Expense Manager`, `display: standalone`), allowing staff to install it onto iOS, Android, Windows, or macOS in seconds.",
    ],
    capabilitiesTitle: "PWA Benefits",
    capabilities: [
      "Opens in standalone app window without browser tab clutter.",
      "Updates itself automatically whenever new capabilities deploy.",
      "Instant access to mobile camera uploads and email deep links.",
    ],
    controlsParagraphs: [
      "Zero local binaries or manual patch cycles required for corporate IT.",
    ],
    walkthroughSteps: [
      { step: "Visit finzola.com", detail: "Open in Chrome, Edge, or Safari." },
      { step: "Select Install / Add", detail: "Add FINZOLA Expense to home screen." },
      { step: "Launch Icon", detail: "Open standalone app with Finzola emblem." },
      { step: "Stay Current", detail: "Receive silent automatic updates." },
    ],
    faqs: [
      {
        question: "Does the installed Finzola app update automatically?",
        answer: "Yes. Add Finzola to a phone or desktop home screen and it opens like a native app, updating itself automatically.",
      },
    ],
    relatedSlugs: ["/platform/installable-pwa-and-multi-device-experience", "/trust-and-security/managed-cloud-hosting"],
    visualKind: "lifecycle",
  },
  {
    slug: "/trust-and-security/managed-cloud-hosting",
    title: "Managed Cloud Hosting",
    eyebrow: "Zero Maintenance",
    h1: "Cloud-Hosted Infrastructure With Nothing to Install or Maintain",
    lead: "Run multi-company expense operations on managed cloud infrastructure without setup servers, databases, or manual upgrades.",
    targetAudience: "IT administrators and CFOs",
    searchIntent: "Finzola cloud hosting and maintenance",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Hosting", value: "Managed Cloud" },
      { label: "Local Setup", value: "Nothing to Install" },
      { label: "Storage/SMTP", value: "Admin Configurable" },
    ],
    overviewParagraphs: [
      "Finance teams should focus on cash discipline, not patching servers. Finzola runs on managed cloud infrastructure so organizations start immediately after Super Admin approval.",
    ],
    capabilitiesTitle: "Cloud Advantages",
    capabilities: [
      "Zero local servers or desktop packages to install or maintain.",
      "Accessible securely across India, the UAE, and distributed teams.",
      "Super Admin console controls SMTP email and cloud file storage bindings.",
    ],
    controlsParagraphs: [
      "Managed hosting pairs with database row isolation and hashed API security.",
    ],
    walkthroughSteps: [
      { step: "Register Org", detail: "Submit request at /register." },
      { step: "Activate Entity", detail: "Super Admin approves company." },
      { step: "Configure Integrations", detail: "Bind SMTP and storage if customized." },
      { step: "Go Live", detail: "Invite users across browsers and PWA." },
    ],
    faqs: [
      {
        question: "Do organizations need to host their own servers to run Finzola?",
        answer: "No. Finzola runs on managed cloud infrastructure, nothing to install or maintain on your side.",
      },
    ],
    relatedSlugs: ["/trust-and-security/installable-pwa-app", "/integrations/smtp-and-cloud-storage"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/preventing-unauthorized-approvals-and-payouts",
    title: "Preventing Unauthorized Approvals & Payouts",
    eyebrow: "Internal Controls",
    h1: "Stop Unauthorized Approvals, Edits & Over-Limit Payouts",
    lead: "Combine per-company role isolation, self-approval blocks, Org Admin approval toggles, and manual-edit controls into a tight control loop.",
    targetAudience: "Internal audit and finance controllers",
    searchIntent: "Internal financial controls in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 13",
    keyFacts: [
      { label: "Self-Approve", value: "Blocked on Server" },
      { label: "Org Admin", value: "Optional Required Review" },
      { label: "AI Edits", value: "Configurable Policy" },
    ],
    overviewParagraphs: [
      "Fraud and errors often slip through edge cases: managers approving their own bills, staff editing extracted invoice totals, or admins skipping review.",
      "Finzola addresses all three directly in server-enforced policy rules.",
    ],
    capabilitiesTitle: "Layered Control Matrix",
    capabilities: [
      "Self-approval prohibited in the database across every role.",
      "Manual edits to AI-read values can disable auto-approval per company.",
      "Super Admins can mandate approval for all Org Admin submissions.",
      "Vendor and Petty Cash pools verify balances before release.",
    ],
    controlsParagraphs: [
      "Every action writes both to expense approval history and platform activity logs.",
    ],
    walkthroughSteps: [
      { step: "Enable Strict Edits", detail: "Require review if AI fields were edited." },
      { step: "Require Admin Approval", detail: "Toggle Org Admin approval in Super Admin." },
      { step: "Enforce Self Block", detail: "Database prevents submitter == approver." },
      { step: "Audit Logs", detail: "Verify compliance inside /logs." },
    ],
    faqs: [
      {
        question: "Can an Org Admin bypass approval on their own expenses if strict policy is enabled?",
        answer: "No. When enabled by the Super Admin per company, every expense submitted by an Org Admin goes to approval regardless of amount.",
      },
    ],
    relatedSlugs: ["/approvals/no-self-approval-rule", "/approvals/org-admin-approval-toggle", "/approvals/manual-edits-policy"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/dual-gate-fund-pool-protection",
    title: "Dual-Gate Fund Pool Protection",
    eyebrow: "Liquidity Safeguard",
    h1: "Verify Fund Pools Both Before Approval & at the Moment of Payment",
    lead: "Protect company cash ceilings with two-stage balance checks inside Petty Cash and Vendor Payment pools.",
    targetAudience: "Treasurers and CFOs",
    searchIntent: "Dual gate fund protection in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6-7, 13",
    keyFacts: [
      { label: "Gate 1", value: "Auto-Approval & Approval" },
      { label: "Gate 2", value: "Moment of Payment (DB)" },
      { label: "Pools", value: "Petty Cash & Vendor" },
    ],
    overviewParagraphs: [
      "Checking pool limits only when an invoice is submitted leaves room for overspend if multiple bills approve together. Finzola enforces pool limits both during approval and again inside the database when Finance pays.",
    ],
    capabilitiesTitle: "Two-Gate Protection",
    capabilities: [
      "Auto-approval requires both personal limit AND pool headroom.",
      "Vendor Payment approvals exceeding available balance are blocked with clear remaining info.",
      "Database re-checks pool balance at the exact moment Finance records payment.",
    ],
    controlsParagraphs: [
      "Petty cash shortfalls flow cleanly into Super Admin-reviewed top-up requests.",
    ],
    walkthroughSteps: [
      { step: "Check at Entry/Approval", detail: "Verify sufficient pool balance before approval." },
      { step: "Show Clear Remaining", detail: "Block over-limit actions with exact balance." },
      { step: "Re-Verify at Payment", detail: "Database checks balance again on payout." },
      { step: "Request Top-Up", detail: "Escalate justified petty cash requests to Super Admin." },
    ],
    faqs: [
      {
        question: "Why check fund balance again at payment time if it was checked at approval?",
        answer: "Because multiple approved expenses could compete for the same pool; re-checking at payment guarantees the database never allows an overdraft.",
      },
    ],
    relatedSlugs: ["/payments/database-fund-verification", "/payments/vendor-payments-pool"],
    visualKind: "payment",
  },
  {
    slug: "/trust-and-security/transparent-product-scope-and-verified-capabilities",
    title: "Transparent Product Scope & Verified Capabilities",
    eyebrow: "Honest Documentation",
    h1: "What Finzola Guarantees, With Zero Inflated Claims",
    lead: "Understand Finzola's exact verified security, isolation, and operational architecture grounded solely in documented capabilities.",
    targetAudience: "Procurement, legal, and compliance reviewers",
    searchIntent: "Verified security architecture of Finzola",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Claims", value: "100% Verified" },
      { label: "Architecture", value: "DB Isolation + Server Rules" },
      { label: "Access", value: "Hashed Keys + OTP" },
    ],
    overviewParagraphs: [
      "Enterprise buyers appreciate clear facts over vague marketing badges. Finzola documents exact controls: database row-level isolation, server-side rules, duplicate protection, accountable logs, OTP resets, and hashed scoped API keys.",
    ],
    capabilitiesTitle: "Verified Controls Summary",
    capabilities: [
      "Company row-level isolation in database.",
      "Server-side business rule checks on approvals, limits, and pools.",
      "Duplicate protection and accountable history logs.",
      "Email OTP password reset, confirmation emails, and hashed API keys.",
    ],
    controlsParagraphs: [
      "For formal security questionnaires or architecture walkthroughs, contact our team through the Enterprise Inquiries channel.",
    ],
    walkthroughSteps: [
      { step: "Review Verified Controls", detail: "Inspect the 6 technical security pillars." },
      { step: "Read Data Isolation Policy", detail: "Check /legal/data-isolation-policy policy details." },
      { step: "Test Role Separation", detail: "Verify Maker/Approver/Finance split." },
      { step: "Inquire Directly", detail: "Reach out via /contact for enterprise reviews." },
    ],
    faqs: [
      {
        question: "Does Finzola publish unverified compliance badges?",
        answer: "No. We present only the verified database, server, account, and API controls built into the platform.",
      },
    ],
    relatedSlugs: ["/trust-and-security", "/legal/data-isolation-policy", "/contact/multi-entity-enterprise-inquiries"],
    visualKind: "security",
  },
  {
    slug: "/trust-and-security/end-to-end-continuous-audit-trail",
    title: "End-To-End Continuous Audit Trail",
    eyebrow: "Complete Traceability",
    h1: "Trace Every Rupee & Dirham From Invoice Upload to Bank Proof & Challan",
    lead: "Combine OCR metadata, line items, approval history, bank proof, TDS challans, and activity logs into an unbroken audit chain.",
    targetAudience: "External auditors, CAs, and CFOs",
    searchIntent: "Complete audit trail across Finzola expense lifecycle",
    sourceRef: "Finzola Product Overview PDF pp. 2-13",
    keyFacts: [
      { label: "Chain", value: "Invoice -> Proof -> Challan" },
      { label: "Logs", value: "Company & Platform" },
      { label: "Export", value: "Excel & API Logs Scope" },
    ],
    overviewParagraphs: [
      "Every stage of Finzola leaves an explicit, timestamped artifact: the uploaded invoice PDF, AI-read fields, approval decision, bank reference and receipt, TDS challan deposit ref, and system activity log.",
    ],
    capabilitiesTitle: "Unbroken Trail Artifacts",
    capabilities: [
      "Original invoice PDF/image + extracted line items.",
      "Chronological approval trail and rejection explanations.",
      "Transaction reference, back-dated or live payment date, and receipt proof.",
      "TDS challan number + deposit date + searchable activity logs.",
    ],
    controlsParagraphs: [
      "Delivered in clean Excel workbooks or queried via the Data Platform API.",
    ],
    walkthroughSteps: [
      { step: "Capture", detail: "Store invoice PDF and extracted fields." },
      { step: "Approve", detail: "Record approver decision and finance assignment." },
      { step: "Pay", detail: "Store UTR/ref, date, and bank receipt." },
      { step: "Reconcile", detail: "Store TDS challan ref and export workbook." },
    ],
    faqs: [
      {
        question: "Are all audit artifacts downloadable in Excel?",
        answer: "Role-formatted Excel exports summarize expenses, dates, and dedicated TDS schedules, while individual records retain attached invoices and proofs.",
      },
    ],
    relatedSlugs: ["/payments/end-of-period-payment-and-tds-reconciliation", "/trust-and-security/accountable-approval-history", "/trust-and-security/audit-logs-for-logins-and-actions"],
    visualKind: "security",
  },
];

export const TRUST_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("trust", t)
);
