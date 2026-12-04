import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/roles",
    title: "Roles",
    eyebrow: "02 / Roles & Workspaces",
    h1: "The Right View for Every Person",
    lead: "Finzola assigns each person one or more roles per company, showing only the screens they need while enforcing every permission on the server.",
    layoutVariant: "hub",
    targetAudience: "Org Admins, Super Admins, and security reviewers",
    searchIntent: "Finzola 5 user roles and permissions overview",
    sourceRef: "Finzola Product Overview PDF p. 4",
    keyFacts: [
      { label: "Total Roles", value: "5 Defined Roles" },
      { label: "Scope", value: "Per Company" },
      { label: "Enforcement", value: "Server & Database" },
    ],
    overviewParagraphs: [
      "Role clarity prevents both confusion and fraud. In Finzola, permissions are assigned per user, per company across five distinct roles: Super admin, Org admin, Maker, Approver, and Finance.",
      "People working across multiple companies sign in once and switch cleanly between roles.",
    ],
    capabilitiesTitle: "Five Verified Finzola Roles",
    capabilities: [
      "Super admin: Onboards companies, sets fund limits and global defaults, manages users, email templates, integrations, and API access.",
      "Org admin: Runs one company, manages users, roles, spend limits, sees every expense, approves/pays, and controls notifications.",
      "Maker: Submits expenses with invoices, selects approver, tracks status, receives decision and payment alerts.",
      "Approver: Reviews expenses sent to them, approves or rejects with reason, and assigns the paying finance user.",
      "Finance: Works payment queue, pays with proof, rejects invalid items, records TDS deposits, and requests petty cash top-ups.",
    ],
    controlsParagraphs: [
      "The backend enforces every role check independently of the UI, preventing unauthorized reads, approvals, or payouts.",
    ],
    table: {
      headers: ["Role", "Scope", "Core Responsibility"],
      rows: [
        ["Super admin", "All Companies", "Onboarding, global defaults, templates, integrations, API keys"],
        ["Org admin", "Single Company", "Users, spend limits, full company visibility, approve & pay"],
        ["Maker", "Own Submissions", "Upload invoices, select approver, track status"],
        ["Approver", "Assigned Queue", "Approve/reject with reason, assign Finance user"],
        ["Finance", "Payment Queue", "Pay with proof, track TDS challans, request top-ups"],
      ],
    },
    walkthroughSteps: [
      { step: "Assign Per Company", detail: "Choose exact role for each user in each legal entity." },
      { step: "Set Spend Limits", detail: "Configure personal vendor and petty cash limits." },
      { step: "Enforce Separation", detail: "Ensure makers cannot approve their own expenses." },
      { step: "Switch Easily", detail: "Use workspace switcher across companies." },
    ],
    faqs: [
      {
        question: "Can an Org Admin also approve and pay expenses?",
        answer: "Yes, though Super Admins can enable a per-company rule requiring every Org Admin submission to go through approval.",
      },
    ],
    relatedSlugs: ["/roles/super-admin-role", "/roles/org-admin-role", "/roles/maker-role", "/roles/approver-role", "/roles/finance-role"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/super-admin-role",
    title: "Super Admin Role",
    eyebrow: "Platform Governance",
    h1: "Super Admin: Cross-Company Platform Administration",
    lead: "Onboard new companies, set fund limits and global defaults, manage users across entities, edit email templates, and control API keys.",
    layoutVariant: "role-matrix",
    targetAudience: "Group IT administrators and platform owners",
    searchIntent: "What can a Super Admin do in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 11",
    keyFacts: [
      { label: "Scope", value: "Platform-Wide" },
      { label: "Unique Power", value: "Login Email Changes" },
      { label: "Route", value: "/super-admin/dashboard" },
    ],
    overviewParagraphs: [
      "The Super Admin sits above individual companies, keeping multi-entity operations consistent while managing platform-wide infrastructure and security.",
    ],
    capabilitiesTitle: "Super Admin Responsibilities",
    capabilities: [
      "Approve or reject company registration requests, or create companies directly.",
      "Set global defaults (default petty cash limit and maximum invoice age).",
      "Review cross-company pending expenses and petty cash top-up requests in one queue.",
      "Manage users across companies, update login emails, configure SMTP/storage, and issue API keys.",
    ],
    controlsParagraphs: [
      "Only Super Admins can modify a user's login email or toggle whether Org Admin expenses require separate approval per company.",
    ],
    walkthroughSteps: [
      { step: "Onboard Entity", detail: "Approve registration or create company with currency & limits." },
      { step: "Set Policies", detail: "Configure global defaults and per-company org admin approval toggles." },
      { step: "Review Top-Ups", detail: "Approve petty cash top-up requests from Finance or Approvers." },
      { step: "Monitor Analytics", detail: "Inspect cross-company trends, vendors, and exports." },
    ],
    faqs: [
      {
        question: "Can a Super Admin export an entire company's expenses at once?",
        answer: "Yes. Super Admins have whole-company Excel export capabilities plus platform-wide analytics.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/roles/org-admin-role", "/integrations/super-admin-onboarding"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/org-admin-role",
    title: "Org Admin Role",
    eyebrow: "Company Administration",
    h1: "Org Admin: Full Control Over One Company",
    lead: "Manage company users, roles, and spend limits, monitor every expense across the company, and configure notification and edit rules.",
    layoutVariant: "role-matrix",
    targetAudience: "Company controllers and finance heads",
    searchIntent: "Org Admin permissions in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 10",
    keyFacts: [
      { label: "Scope", value: "Single Company" },
      { label: "Visibility", value: "Every Expense" },
      { label: "Settings", value: "Digests & Edit Rules" },
    ],
    overviewParagraphs: [
      "An Org Admin runs day-to-day operations for one company entity, managing who can submit, approve, or pay, setting spend limits, and keeping company rules aligned.",
    ],
    capabilitiesTitle: "Org Admin Capabilities",
    capabilities: [
      "Add users, assign roles, and configure vendor & petty cash personal spend limits.",
      "View every expense submitted, approved, rejected, or paid across the entire company.",
      "Approve or pay expenses when needed (subject to Super Admin org-admin approval policy).",
      "Configure company email digest schedule (instant vs. 10-min) and manual-edit auto-approval rules.",
    ],
    controlsParagraphs: [
      "Super Admins can require per company that every expense submitted by an Org Admin goes through another approver regardless of amount.",
    ],
    walkthroughSteps: [
      { step: "Add Team", detail: "Assign Makers, Approvers, and Finance inside /users." },
      { step: "Set Limits", detail: "Configure personal vendor and petty cash limits." },
      { step: "Tune Settings", detail: "Choose digest timing and manual-edit rules in /settings." },
      { step: "Audit Activity", detail: "Monitor Insights, Exports, and Company Logs." },
    ],
    faqs: [
      {
        question: "Does an Org Admin automatically have access to other companies?",
        answer: "No. Org Admin access is strictly isolated to the specific company assigned.",
      },
    ],
    relatedSlugs: ["/roles/personal-spend-limits", "/approvals/org-admin-approval-toggle", "/platform/company-settings-panel"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/maker-role",
    title: "Maker Role",
    eyebrow: "Expense Submission",
    h1: "Maker: Upload Invoices & Track Status Effortlessly",
    lead: "Submit expenses with AI-read invoices, pick the approver, monitor live status, and receive automatic approval, rejection, and payment alerts.",
    layoutVariant: "role-matrix",
    targetAudience: "Operations staff, department leads, and employees",
    searchIntent: "Finzola Maker role workflow",
    sourceRef: "Finzola Product Overview PDF pp. 3-5, 10",
    keyFacts: [
      { label: "Primary Screen", value: "/expenses/new" },
      { label: "Routing", value: "Picks Approver" },
      { label: "Restriction", value: "Never Self-Approve" },
    ],
    overviewParagraphs: [
      "Makers initiate the expense workflow. By building submission around invoice OCR and AI extraction, Finzola saves Makers from retyping vendor names, GST details, and line items.",
    ],
    capabilitiesTitle: "Maker Capabilities",
    capabilities: [
      "Upload PDF or image invoices (GST or VAT) and review extracted fields.",
      "Select TDS section, choose Petty Cash or Vendor Pool, and mark urgent if needed.",
      "Select a registered vendor or enter a custom payee with UPI ID.",
      "Track status in real time and receive email updates on approval, rejection, or payment.",
    ],
    controlsParagraphs: [
      "Makers can never pick themselves as approver. If within spend limit and pool balance, eligible expenses auto-approve straight to Finance.",
    ],
    walkthroughSteps: [
      { step: "Upload Invoice", detail: "Drop document onto /expenses/new." },
      { step: "Check Details", detail: "Confirm highlighted fields, TDS, and pool." },
      { step: "Select Approver", detail: "Pick an authorized approver or route auto-approved to finance." },
      { step: "Track Payout", detail: "Follow status updates until Finance attaches proof." },
    ],
    faqs: [
      {
        question: "What happens if a Maker uploads an invoice twice?",
        answer: "Finzola flags duplicate invoices automatically before submission (ignoring previously rejected expenses).",
      },
    ],
    relatedSlugs: ["/capture", "/capture/ai-invoice-reading", "/roles/personal-spend-limits"],
    visualKind: "capture",
  },
  {
    slug: "/roles/approver-role",
    title: "Approver Role",
    eyebrow: "Spend Review",
    h1: "Approver: Fast Decisions With Complete Context",
    lead: "Inspect amounts, TDS, invoice file, line items, and approval history on one screen, then approve to Finance or reject with a clear reason.",
    layoutVariant: "role-matrix",
    targetAudience: "Department heads, managers, and controllers",
    searchIntent: "Finzola Approver role responsibilities",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 10",
    keyFacts: [
      { label: "Primary Screen", value: "/approvals" },
      { label: "Tabs", value: "Pending & History" },
      { label: "Handoff", value: "Picks Finance User" },
    ],
    overviewParagraphs: [
      "Approvers need confidence without digging through multiple tabs. Finzola presents every piece of financial context on a single approval screen.",
    ],
    capabilitiesTitle: "Approver Capabilities",
    capabilities: [
      "See gross amount, TDS breakdown, net payable, PDF invoice, line items, and payee together.",
      "Approve and assign which Finance user pays the bill.",
      "Reject with a required written reason emailed straight to the Maker.",
      "Add a new vendor record directly during approval or request petty cash top-ups.",
    ],
    controlsParagraphs: [
      "Server rules prevent Approvers from approving their own submissions or approving vendor payments that exceed available pool balance.",
    ],
    walkthroughSteps: [
      { step: "Open Queue", detail: "Review assigned items in the Pending tab." },
      { step: "Verify Documents", detail: "Cross-check PDF against extracted line items and TDS." },
      { step: "Assign Finance", detail: "Pick the Finance user who will settle the payment." },
      { step: "Decide", detail: "Click Approve or provide rejection feedback." },
    ],
    faqs: [
      {
        question: "Are Approvers notified once Finance pays an expense they approved?",
        answer: "Yes. According to Finzola's notification matrix, Approvers receive notifications both on submission and on final payment.",
      },
    ],
    relatedSlugs: ["/approvals", "/approvals/single-screen-approval", "/approvals/no-self-approval-rule"],
    visualKind: "approval",
  },
  {
    slug: "/roles/finance-role",
    title: "Finance Role",
    eyebrow: "Payment & Tax Settlement",
    h1: "Finance: Work the Payment Queue & Track Tax Deposits",
    lead: "Pay approved expenses with proof, reject invalid submissions before payout, manage TDS challans, and request petty cash top-ups.",
    layoutVariant: "role-matrix",
    targetAudience: "Accounts payable teams and treasury staff",
    searchIntent: "Finzola Finance role workflow",
    sourceRef: "Finzola Product Overview PDF pp. 4, 7, 10",
    keyFacts: [
      { label: "Primary Screen", value: "/finance" },
      { label: "Proof", value: "Receipt / Screenshot" },
      { label: "Tax", value: "Challan Tracking" },
    ],
    overviewParagraphs: [
      "Finance turns approved requests into audited payments while protecting Petty Cash and Vendor Payment pool limits.",
    ],
    capabilitiesTitle: "Finance Capabilities",
    capabilities: [
      "Search awaiting and paid queues by invoice number, vendor, TDS amount, or section.",
      "Record transaction reference, payment date (back-dated allowed), and upload proof.",
      "Reject an approved expense with a reason before payout if banking or compliance issues appear.",
      "Record TDS challan deposits and raise Petty Cash top-up requests for Super Admin review.",
    ],
    controlsParagraphs: [
      "The database re-checks fund pool balances at the exact moment of payment so limits are never breached.",
    ],
    walkthroughSteps: [
      { step: "Inspect Urgent Items", detail: "Prioritize highlighted urgent payouts in /finance." },
      { step: "Confirm Vendor & Pool", detail: "Verify bank/UPI/IBAN details and pool balance." },
      { step: "Attach Proof", detail: "Record transaction ref, date, and bank receipt." },
      { step: "Update TDS Tab", detail: "Mark deposited TDS with challan reference and date." },
    ],
    faqs: [
      {
        question: "Can Finance reject an expense after an Approver already approved it?",
        answer: "Yes. Finance can reject an approved expense with a written reason before it is marked paid.",
      },
    ],
    relatedSlugs: ["/payments", "/platform/finance-and-payment-queue", "/platform/tds-payments-tab"],
    visualKind: "payment",
  },
  {
    slug: "/roles/one-login-many-companies",
    title: "One Login, Many Companies",
    eyebrow: "Unified Authentication",
    h1: "Sign In Once Across Every Entity You Work With",
    lead: "Eliminate duplicate logins across subsidiaries, hold distinct roles in multiple companies under a single verified email.",
    targetAudience: "Multi-entity staff and shared services teams",
    searchIntent: "Single login for multiple companies in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3-4",
    keyFacts: [
      { label: "Accounts Needed", value: "1 Per Person" },
      { label: "Role Flexibility", value: "Different Per Company" },
      { label: "Isolation", value: "Strict Per Entity" },
    ],
    overviewParagraphs: [
      "Shared controllers and operational leaders often work across several companies. Maintaining separate passwords per entity slows work and increases error risk.",
      "Finzola links one user login to any number of companies, displaying only the data belonging to the active company.",
    ],
    capabilitiesTitle: "Unified Login Benefits",
    capabilities: [
      "Single set of credentials protected by OTP resets and email-confirmed password changes.",
      "Independent role assignment inside each connected company.",
      "Email deep links switch directly into the exact company and role automatically.",
    ],
    controlsParagraphs: [
      "Login email updates are locked to Super Admin execution to prevent unauthorized account takeover across multi-company users.",
    ],
    walkthroughSteps: [
      { step: "Authenticate", detail: "Sign in at finzola.com/login with your email." },
      { step: "Review Companies", detail: "See every company linked to your account." },
      { step: "Operate in Context", detail: "Submit, approve, or pay inside the chosen company." },
      { step: "Switch Anytime", detail: "Change workspace context without signing out." },
    ],
    faqs: [
      {
        question: "If I change my password, does it update across all my companies?",
        answer: "Yes, because you hold one login across companies, and password changes trigger an automatic confirmation email.",
      },
    ],
    relatedSlugs: ["/platform/workspace-switcher", "/roles/instant-workspace-switching", "/trust-and-security/otp-and-account-security"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/instant-workspace-switching",
    title: "Instant Workspace Switching",
    eyebrow: "Context Mobility",
    h1: "Screens, Data & Permissions Shift Instantly With Every Switch",
    lead: "Move between Maker, Approver, Finance, and Org Admin duties across companies without reload friction or stale cache.",
    targetAudience: "Multi-role users",
    searchIntent: "How Finzola switches company and role context",
    sourceRef: "Finzola Product Overview PDF p. 4",
    keyFacts: [
      { label: "Transition", value: "Instant" },
      { label: "Scope Shift", value: "Screens, Data, Rules" },
      { label: "Route", value: "/select-context" },
    ],
    overviewParagraphs: [
      "When you switch from Company A to Company B, Finzola updates your navigation items, dashboard metrics, currency formatting, vendor master, and server-side permission scope together.",
    ],
    capabilitiesTitle: "What Updates on Switch",
    capabilities: [
      "Navigation menu dynamically adapts to your role in the newly selected entity.",
      "Dashboard and Insights recalculate around the selected company's currency and data.",
      "Pending approvals and payment queues reload strictly for that entity.",
    ],
    controlsParagraphs: [
      "No data from Company A remains queryable while working inside Company B.",
    ],
    walkthroughSteps: [
      { step: "Open Switcher", detail: "Click active workspace selector." },
      { step: "Choose Target Role/Company", detail: "Select the destination entity." },
      { step: "Verify Header Context", detail: "Confirm updated company name and currency." },
      { step: "Continue Working", detail: "Process approvals or payments immediately." },
    ],
    faqs: [
      {
        question: "Can one user hold multiple roles inside the same company?",
        answer: "Yes, for example, Company A can grant a person both Org Admin and Maker roles, as shown in the Product Overview diagram.",
      },
    ],
    relatedSlugs: ["/platform/workspace-switcher", "/roles/one-login-many-companies", "/trust-and-security/company-data-isolation"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/personal-spend-limits",
    title: "Personal Spend Limits",
    eyebrow: "Automated Controls",
    h1: "Separate Personal Spend Limits for Petty Cash & Vendor Payments",
    lead: "Set per-person thresholds so routine expenses auto-approve cleanly while higher-value bills route automatically to an Approver.",
    targetAudience: "Org Admins and Finance controllers",
    searchIntent: "Configure personal spend limits in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6",
    keyFacts: [
      { label: "Pools Covered", value: "2 Distinct Limits" },
      { label: "Configured By", value: "Org Admin" },
      { label: "Effect", value: "Auto-Approval Gate" },
    ],
    overviewParagraphs: [
      "Org Admins set two personal spend limits for each person: one for vendor payments and one for petty cash.",
      "When a submitted expense falls within the user's personal spend limit and the company's fund pool still has sufficient balance, Finzola can auto-approve it straight to Finance.",
    ],
    capabilitiesTitle: "Spend Limit Mechanics",
    capabilities: [
      "Independent ceiling for Vendor Payments vs. Petty Cash.",
      "Auto-approval requires BOTH personal limit eligibility AND available fund balance.",
      "Expenses above either ceiling automatically require Approver sign-off.",
    ],
    controlsParagraphs: [
      "Personal spend limit eligibility is re-evaluated on the server on every submission and edit.",
    ],
    walkthroughSteps: [
      { step: "Open User Profile", detail: "Org Admin edits user settings in /users." },
      { step: "Enter Vendor Limit", detail: "Set max auto-approvable vendor expense." },
      { step: "Enter Petty Cash Limit", detail: "Set max auto-approvable petty cash expense." },
      { step: "Test Routing", detail: "Within-limit bills route straight to Finance." },
    ],
    faqs: [
      {
        question: "What happens if an expense is inside a user's spend limit, but the fund pool is low?",
        answer: "Auto-approval does not bypass fund balances; both the personal spend limit and fund balance must allow it.",
      },
    ],
    relatedSlugs: ["/approvals/auto-approval-within-limits", "/payments/petty-cash-monthly-pool", "/roles/org-admin-role"],
    visualKind: "approval",
  },
  {
    slug: "/roles/email-deep-links-into-role-and-company",
    title: "Email Deep Links Into Role & Company",
    eyebrow: "Zero-Friction Routing",
    h1: "Open Expense Links Straight Into the Right Company & Role",
    lead: "Links inside Finzola notification emails carry the exact workspace context so recipients never have to hunt across companies.",
    targetAudience: "Approvers, Finance, Makers, and multi-entity users",
    searchIntent: "How Finzola email deep links work",
    sourceRef: "Finzola Product Overview PDF pp. 4, 10",
    keyFacts: [
      { label: "Entry Point", value: "Email Open Button" },
      { label: "Target", value: "Exact Company & Role" },
      { label: "Benefit", value: "Zero Searching" },
    ],
    overviewParagraphs: [
      "When someone oversees five companies, finding which company sent an approval request wastes minutes. Every row in a Finzola email digest carries an Open button tuned to the exact company and role.",
    ],
    capabilitiesTitle: "Deep-Link Behavior",
    capabilities: [
      "Every email digest row displays an Open action.",
      "Clicking Open lands the signed-in person directly in the matching company and role.",
      "Eliminates manual workspace picking when responding to urgent approvals or payments.",
    ],
    controlsParagraphs: [
      "Authentication and company membership remain verified on the server before rendering the target expense.",
    ],
    walkthroughSteps: [
      { step: "Receive Digest", detail: "Email shows company name and expense table." },
      { step: "Click Open", detail: "Select the row's Open link." },
      { step: "Auto-Switch Context", detail: "Finzola opens the right company and role view." },
      { step: "Take Action", detail: "Approve, reject, or settle payment right away." },
    ],
    faqs: [
      {
        question: "Does an email deep link work if I am currently viewing a different company?",
        answer: "Yes. Opening the link switches your active workspace directly into the company where the expense lives.",
      },
    ],
    relatedSlugs: ["/notifications/deep-email-links", "/notifications/bundled-email-digests", "/platform/workspace-switcher"],
    visualKind: "digest",
  },
  {
    slug: "/roles/server-side-permission-enforcement",
    title: "Server-Side Permission Enforcement",
    eyebrow: "Access Integrity",
    h1: "Permissions Checked in the Database and the Screen",
    lead: "Hiding buttons on screen is never enough, Finzola enforces role capabilities, company boundaries, and approval rules inside the backend.",
    targetAudience: "Security teams and auditors",
    searchIntent: "Server-side role enforcement in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 13",
    keyFacts: [
      { label: "Layer", value: "Database & Server" },
      { label: "Self-Approval", value: "Hard Blocked" },
      { label: "Data Scope", value: "Company Isolated" },
    ],
    overviewParagraphs: [
      "Finzola's access architecture ensures that even an API call or crafted request outside the standard UI encounters the exact same role, self-approval, and fund-balance checks.",
    ],
    capabilitiesTitle: "Enforced Server Rules",
    capabilities: [
      "Who may approve or mark an expense paid.",
      "Auto-approval eligibility and personal spend limit validation.",
      "Self-approval prevention across Makers and Approvers.",
      "Fund pool balance verification at payment time.",
    ],
    controlsParagraphs: [
      "Database-level controls eliminate client-side bypass risks across all five roles.",
    ],
    walkthroughSteps: [
      { step: "Request Arrives", detail: "Action sent from browser PWA or API." },
      { step: "Verify Session & Company", detail: "Confirm user belongs to target company." },
      { step: "Check Role & Limits", detail: "Validate role rights, self-approval, and balances." },
      { step: "Commit & Log", detail: "Persist change and write audit record." },
    ],
    faqs: [
      {
        question: "What happens if someone attempts to approve their own expense via a direct request?",
        answer: "The server and database reject the action because self-approval prevention is enforced server-side.",
      },
    ],
    relatedSlugs: ["/trust-and-security/server-side-business-rules", "/approvals/no-self-approval-rule", "/trust-and-security/company-data-isolation"],
    visualKind: "security",
  },
  {
    slug: "/roles/role-specific-screen-isolation",
    title: "Role-Specific Screen Isolation",
    eyebrow: "Clean Workspace UX",
    h1: "Zero Clutter: Every Person Sees Only What Their Role Needs",
    lead: "Keep Makers focused on submissions, Approvers focused on decisions, and Finance focused on payments and TDS compliance.",
    targetAudience: "Operations teams and UX reviewers",
    searchIntent: "Role-based UI isolation in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 4",
    keyFacts: [
      { label: "Makers", value: "Submit & Track" },
      { label: "Approvers", value: "Assigned Reviews" },
      { label: "Finance", value: "Pay Queue & TDS" },
    ],
    overviewParagraphs: [
      "Complex enterprise software fails when staff are overwhelmed by admin menus they never use. Finzola renders clean, focused workspaces tailored strictly to the user's active role.",
    ],
    capabilitiesTitle: "Screen Scope by Role",
    capabilities: [
      "Makers see New Expense, their own ledger, and role-shaped dashboard.",
      "Approvers see assigned Pending & History tabs plus approval details.",
      "Finance sees Awaiting Payment, Paid, TDS Payments, and pool top-up tools.",
      "Org Admins see full company visibility, users, spend limits, settings, and logs.",
    ],
    controlsParagraphs: [
      "Screen isolation reduces training time for new staff while keeping sensitive company-wide vendor and payment records protected.",
    ],
    walkthroughSteps: [
      { step: "Assign Role", detail: "Grant least-privilege role inside company." },
      { step: "Render Focused UI", detail: "Navigation displays only authorized workspace tabs." },
      { step: "Shape Dashboard", detail: "Metrics reflect submitted, approved, or paid items." },
      { step: "Back With Server Rules", detail: "Routes reject unauthorized direct navigation." },
    ],
    faqs: [
      {
        question: "Can a Maker view another department's approved vendor payouts?",
        answer: "No. Unless assigned Approver, Finance, or Org Admin access, Makers only view their own submissions.",
      },
    ],
    relatedSlugs: ["/roles", "/platform/role-shaped-dashboard", "/roles/server-side-permission-enforcement"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/managing-users-across-companies",
    title: "Managing Users Across Companies",
    eyebrow: "Super Admin Control",
    h1: "View Every User & Their Multi-Company Roles in One Directory",
    lead: "Super Admins oversee all platform users, inspect which companies and roles each person holds, and update login emails securely.",
    targetAudience: "Super Admins",
    searchIntent: "Manage multi-company users in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 11, 13",
    keyFacts: [
      { label: "Route", value: "/super-admin/users" },
      { label: "Email Control", value: "Super Admin Exclusive" },
      { label: "Visibility", value: "Cross-Company" },
    ],
    overviewParagraphs: [
      "When staff change roles across subsidiaries or update corporate email domains, Super Admins inspect and maintain user records centrally without contacting every Org Admin individually.",
    ],
    capabilitiesTitle: "Cross-Company User Tools",
    capabilities: [
      "List every user across all onboarded companies.",
      "Inspect per-company role assignments at a glance.",
      "Update a person's login email securely (Super Admin exclusive capability).",
    ],
    controlsParagraphs: [
      "Restricting login email modifications to Super Admins prevents unauthorized credential swaps across multi-company accounts.",
    ],
    walkthroughSteps: [
      { step: "Open Super Admin Users", detail: "Navigate to /super-admin/users." },
      { step: "Inspect Assignments", detail: "Review companies and roles linked to a user." },
      { step: "Update Email if Needed", detail: "Execute controlled login email change." },
      { step: "Audit in Logs", detail: "Confirm action recorded in platform activity logs." },
    ],
    faqs: [
      {
        question: "Can an Org Admin change a user's login email?",
        answer: "No. Per Finzola's security rules, login emails can only be changed by the Super Admin.",
      },
    ],
    relatedSlugs: ["/roles/super-admin-role", "/platform/super-admin-console", "/trust-and-security/otp-and-account-security"],
    visualKind: "workspace",
  },
  {
    slug: "/roles/controlled-login-email-governance",
    title: "Controlled Login Email Governance",
    eyebrow: "Identity Security",
    h1: "Why Only Super Admins Can Change Login Emails",
    lead: "Protect multi-company access by preventing unauthorized email swaps and requiring verified OTP password flows.",
    targetAudience: "Security administrators and Super Admins",
    searchIntent: "How login email updates are secured in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 11, 13",
    keyFacts: [
      { label: "Email Changes", value: "Super Admin Only" },
      { label: "Password Reset", value: "Email OTP" },
      { label: "Password Change", value: "Email Confirmed" },
    ],
    overviewParagraphs: [
      "Because one login email can hold Approver or Finance rights across several companies, securing identity changes is critical. Finzola restricts login email modifications solely to Super Admins.",
    ],
    capabilitiesTitle: "Account Identity Safeguards",
    capabilities: [
      "Login email edits blocked for regular users and Org Admins.",
      "Password resets use one-time codes (OTP) sent to the verified email.",
      "Password changes automatically send email confirmation notifications.",
    ],
    controlsParagraphs: [
      "Every identity and login event writes to the searchable activity log.",
    ],
    walkthroughSteps: [
      { step: "Request Change", detail: "Employee or Org Admin requests corporate email update." },
      { step: "Super Admin Verifies", detail: "Super Admin validates identity and updates email." },
      { step: "OTP / Password Flow", detail: "User secures credentials with email confirmation." },
      { step: "Log Recorded", detail: "Action appears in platform audit logs." },
    ],
    faqs: [
      {
        question: "How do password resets work in Finzola?",
        answer: "Password resets use one-time codes sent by email, and password changes trigger an automatic confirmation email.",
      },
    ],
    relatedSlugs: ["/trust-and-security/otp-and-account-security", "/roles/super-admin-role", "/roles/one-login-many-companies"],
    visualKind: "security",
  },
  {
    slug: "/roles/how-roles-and-spend-limits-route-auto-approvals",
    title: "How Roles & Spend Limits Route Auto-Approvals",
    eyebrow: "Workflow Routing",
    h1: "How Personal Spend Limits & Roles Determine Routing",
    lead: "Understand the exact handoff between Maker, Approver, Org Admin, and Finance when an expense qualifies for auto-approval.",
    targetAudience: "Makers, Approvers, and Org Admins",
    searchIntent: "How auto-approval interacts with Finzola roles",
    sourceRef: "Finzola Product Overview PDF pp. 3-6",
    keyFacts: [
      { label: "Qualifies", value: "Within Limit & Pool" },
      { label: "Destination", value: "Straight to Finance" },
      { label: "Exception", value: "Org Admin Policy Toggle" },
    ],
    overviewParagraphs: [
      "Auto-approval eliminates bottlenecks for everyday bills while preserving oversight where it matters. Three checks decide whether a bill skips manual approval: personal spend limit, fund pool balance, and company policy.",
    ],
    capabilitiesTitle: "Routing Decision Factors",
    capabilities: [
      "Is the amount within the submitter's personal vendor or petty cash spend limit?",
      "Does the chosen fund pool hold sufficient balance?",
      "Did the company disable auto-approval for manually edited AI invoices?",
      "Is the submitter an Org Admin in a company requiring approval for all Org Admin expenses?",
    ],
    controlsParagraphs: [
      "When all checks pass, the expense goes straight to the assigned Finance user's awaiting-payment queue.",
    ],
    walkthroughSteps: [
      { step: "Maker Submits", detail: "Upload invoice and select pool." },
      { step: "Evaluate Rules", detail: "Server checks spend limit, pool balance, and edit flags." },
      { step: "Route", detail: "Auto-approved -> Finance; otherwise -> Approver." },
      { step: "Notify", detail: "Maker, Org Admin, and Finance receive status alerts." },
    ],
    faqs: [
      {
        question: "Who gets notified when an expense is auto-approved?",
        answer: "Finance, Org Admin, and the Maker receive notification updates per Finzola's event matrix.",
      },
    ],
    relatedSlugs: ["/approvals/auto-approval-within-limits", "/roles/personal-spend-limits", "/approvals/manual-edits-policy"],
    visualKind: "approval",
  },
];

export const ROLES_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("roles", t)
);

