import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/platform",
    title: "Platform",
    eyebrow: "Platform Architecture",
    h1: "One App, Every Expense Workspace",
    lead: "Explore all 20 workspace areas inside Finzola, from the context switcher and new-expense form to the Finance queue, Payment Calendar, and Super Admin console.",
    layoutVariant: "hub",
    targetAudience: "Makers, Approvers, Finance, Org Admins, and Super Admins",
    searchIntent: "Overview of Finzola workspace screens and platform areas",
    sourceRef: "Finzola Product Overview PDF pp. 3-11; finzola.com routes",
    keyFacts: [
      { label: "Workspaces", value: "20 Platform Areas" },
      { label: "Visibility", value: "Role-Scoped" },
      { label: "App Delivery", value: "Web & Installable PWA" },
    ],
    overviewParagraphs: [
      "Finzola organizes expense operations into clean, purpose-built screens. Each user sees only the workspace areas permitted by their role inside the active company.",
      "Switching companies via /select-context immediately updates the available screens, currency, vendor master, and fund pool balances.",
    ],
    capabilitiesTitle: "Core Workspace Areas",
    capabilities: [
      "Context Switcher (/select-context) and Role-Shaped Dashboard (/dashboard).",
      "New Expense Capture (/expenses/new), Expense Ledger (/expenses), and Detail View (/expenses/:id).",
      "Approvals Queue (/approvals), Finance Payment Queue (/finance), and TDS Payments Tab.",
      "Vendor Master (/vendors), Insights & Payment Calendar (/expense-insights), Exports (/export), and Super Admin Console (/super-admin).",
    ],
    controlsParagraphs: [
      "Server-side route and row guards enforce role boundaries even when links or API calls are triggered directly.",
    ],
    walkthroughSteps: [
      { step: "Select Company", detail: "Choose company and role from the workspace switcher." },
      { step: "Capture or Review", detail: "Open New Expense, Approvals, or Finance Queue." },
      { step: "Track & Plan", detail: "Inspect Insights and Payment Calendar for upcoming outflows." },
      { step: "Export & Administer", detail: "Download role Excel packs or configure policies in Settings." },
    ],
    faqs: [
      {
        question: "Do all roles see the exact same navigation menu?",
        answer: "No. Finzola shows each person only the screens and expenses their assigned role in that company needs.",
      },
    ],
    relatedSlugs: ["/platform/workspace-switcher", "/platform/role-shaped-dashboard", "/platform/super-admin-console", "/roles"],
    visualKind: "workspace",
  },
  {
    slug: "/platform/workspace-switcher",
    title: "Workspace Switcher",
    eyebrow: "Route: /select-context",
    h1: "Switch Companies & Roles in One Click",
    lead: "Move easily between every company and role your account holds without logging out or opening separate browser profiles.",
    targetAudience: "Multi-company staff, approvers, and shared finance teams",
    searchIntent: "Finzola multi-company workspace switcher",
    sourceRef: "Finzola Product Overview PDF p. 4; finzola.com /select-context",
    keyFacts: [
      { label: "App Route", value: "/select-context" },
      { label: "Login", value: "1 Account" },
      { label: "Switch Speed", value: "Instant" },
    ],
    overviewParagraphs: [
      "People who work across several entities sign in once. The workspace switcher lists each company and every role held there, such as Org Admin + Maker in Company A and Approver in Company B.",
      "Selecting a company immediately swaps the active dataset, permissions, currency, and vendor list.",
    ],
    capabilitiesTitle: "Switcher Capabilities",
    capabilities: [
      "Displays every authorized company alongside role badges.",
      "Instant context switching updates screens, data, and server permissions together.",
      "Works easily with email deep links that auto-select the right company and role.",
    ],
    controlsParagraphs: [
      "Context changes re-scope every database query to the active company ID so rows from other entities never leak across views.",
    ],
    walkthroughSteps: [
      { step: "Sign In Once", detail: "Authenticate with your single Finzola login." },
      { step: "View Assignments", detail: "See Company A and Company B with corresponding role badges." },
      { step: "Click to Switch", detail: "Select target workspace to load its dashboard and queues." },
      { step: "Follow Deep Links", detail: "Open email links to jump straight into the matching company." },
    ],
    faqs: [
      {
        question: "Do I have to pick a company every time I click an email notification?",
        answer: "No. Deep links inside Finzola emails already know the target company and role and land you directly there.",
      },
    ],
    relatedSlugs: ["/roles/one-login-many-companies", "/notifications/deep-email-links", "/trust-and-security/company-data-isolation"],
    visualKind: "workspace",
  },
  {
    slug: "/platform/role-shaped-dashboard",
    title: "Role-Shaped Dashboard",
    eyebrow: "Route: /dashboard",
    h1: "A Live Dashboard Shaped Around Your Active Role",
    lead: "See recent expenses and spend by category for any date range, automatically tailored to what you submitted, approved, or paid.",
    targetAudience: "Makers, Approvers, Finance, and Org Admins",
    searchIntent: "Finzola role-shaped financial dashboard",
    sourceRef: "Finzola Product Overview PDF p. 9; finzola.com /dashboard",
    keyFacts: [
      { label: "App Route", value: "/dashboard" },
      { label: "Filtering", value: "Any Date Range" },
      { label: "Categories", value: "9 Spend Categories" },
    ],
    overviewParagraphs: [
      "Instead of cluttering everyone with irrelevant metrics, Finzola shapes the main dashboard around the active role: Makers see what they submitted, Approvers see what they approved, and Finance sees what they paid.",
      "Spend by category breaks down expenses across Supplies, Equipment, Events, Marketing, Furniture, Travel, Software, Miscellaneous, and Other.",
    ],
    capabilitiesTitle: "Dashboard Highlights",
    capabilities: [
      "Custom date range selector updates recent expenses and category totals live.",
      "Automatic role scoping (what I submitted / what I approved / what I paid).",
      "Org Admins gain full-company visibility across all submitters and approvers.",
    ],
    controlsParagraphs: [
      "Dashboard aggregations respect database row-level isolation for the currently active company.",
    ],
    walkthroughSteps: [
      { step: "Open Dashboard", detail: "Land on /dashboard after workspace selection." },
      { step: "Pick Date Range", detail: "Filter recent expenses and category totals." },
      { step: "Inspect Category Mix", detail: "Review spend distribution across verified categories." },
      { step: "Drill Into Records", detail: "Click any expense row to inspect its invoice and history." },
    ],
    faqs: [
      {
        question: "Which expense categories appear on the Finzola dashboard?",
        answer: "Finzola tracks Supplies, Equipment, Events, Marketing, Furniture, Travel, Software, Miscellaneous, and Other.",
      },
    ],
    relatedSlugs: ["/insights/live-role-dashboard", "/insights/spend-by-category-breakdown", "/capture/expense-categories-list"],
    visualKind: "calendar",
  },
  {
    slug: "/platform/new-expense-and-ai-capture",
    title: "New Expense & AI Capture",
    eyebrow: "Route: /expenses/new",
    h1: "Invoice-First Expense Entry Powered by AI Extraction",
    lead: "Upload an invoice PDF or image and let Finzola pre-fill vendor, invoice number, date, tax, and line items before submission.",
    targetAudience: "Makers and Org Admins submitting expenses",
    searchIntent: "Finzola new expense form and AI invoice capture",
    sourceRef: "Finzola Product Overview PDF p. 5; finzola.com /expenses/new",
    keyFacts: [
      { label: "App Route", value: "/expenses/new" },
      { label: "Formats", value: "PDF, JPG, JPEG, PNG" },
      { label: "Regions", value: "India GST & UAE VAT" },
    ],
    overviewParagraphs: [
      "The new-expense screen is built around the invoice document rather than blank text boxes. OCR and AI extraction handle even scanned and rotated invoices.",
      "Makers pick the TDS section and rate, select Petty Cash or Vendor Payment pool, choose either a registered vendor or one-off UPI payee, and review everything before routing.",
    ],
    capabilitiesTitle: "Capture Screen Workflow",
    capabilities: [
      "Extracts vendor, invoice no., invoice date, amounts, tax, and individual line items.",
      "Cross-checks numeric total against amount written in words.",
      "Computes TDS deduction and net payable live at entry.",
      "Flags duplicate invoices and enforces maximum invoice age limits.",
    ],
    controlsParagraphs: [
      "Required fields validate before review, and Makers are prevented from picking themselves as the approver.",
    ],
    walkthroughSteps: [
      { step: "Upload File", detail: "Drop PDF, JPG, JPEG, or PNG invoice." },
      { step: "Verify AI Fields", detail: "Confirm highlighted fields read from the invoice." },
      { step: "Set Tax & Pool", detail: "Choose TDS section and Petty Cash vs. Vendor pool." },
      { step: "Review & Submit", detail: "Select approver and confirm on the review screen." },
    ],
    faqs: [
      {
        question: "What if an expense falls within my personal spend limit?",
        answer: "Expenses within your spend limit and available fund balance can be auto-approved and routed straight to a finance user.",
      },
    ],
    relatedSlugs: ["/capture", "/capture/ai-invoice-reading", "/capture/pre-submission-review-screen"],
    visualKind: "capture",
  },
  {
    slug: "/platform/expenses-ledger",
    title: "Expenses Ledger",
    eyebrow: "Route: /expenses",
    h1: "Track Every Submitted Expense in One Searchable Ledger",
    lead: "Monitor approval status, payment completion, urgency flags, and rejection reasons across all submitted expenses.",
    targetAudience: "Makers and Org Admins",
    searchIntent: "View and filter expense ledger in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 10; finzola.com /expenses",
    keyFacts: [
      { label: "App Route", value: "/expenses" },
      { label: "States", value: "Pending, Approved, Rejected, Paid" },
      { label: "Mobile", value: "Responsive Scrolling Tables" },
    ],
    overviewParagraphs: [
      "The Expenses Ledger gives Makers clear visibility into everything they have submitted without pinging Approvers or Finance for updates, while Org Admins see the entire company ledger.",
    ],
    capabilitiesTitle: "Ledger Features",
    capabilities: [
      "Real-time status indicators across pending, approved, rejected, and paid expenses.",
      "Urgency markers and reminder countdown visibility.",
      "Clean horizontal scrolling on mobile phones and tablets.",
      "Direct click-through to individual expense detail records.",
    ],
    controlsParagraphs: [
      "Makers only see their own company submissions unless granted Org Admin visibility.",
    ],
    walkthroughSteps: [
      { step: "Open Expenses", detail: "Navigate to /expenses inside the active company." },
      { step: "Filter Status", detail: "Narrow down pending, rejected, or paid items." },
      { step: "Check Urgency", detail: "View reminder countdowns for urgent bills." },
      { step: "Open Record", detail: "Inspect invoice, approval trail, or payment proof." },
    ],
    faqs: [
      {
        question: "Can Makers see other staff members' expenses in the ledger?",
        answer: "Makers see their own submissions; Org Admins see every expense across the company.",
      },
    ],
    relatedSlugs: ["/platform/expense-detail-record", "/roles/maker-role", "/notifications/urgency-flags-and-countdown-reminders"],
    visualKind: "lifecycle",
  },
  {
    slug: "/platform/expense-detail-record",
    title: "Expense Detail Record",
    eyebrow: "Route: /expenses/:id",
    h1: "Complete Audit Trail on Every Single Expense",
    lead: "Inspect gross amount, TDS deduction, net payable, original invoice PDF, line items, full approval history, and attached payment proof on one page.",
    targetAudience: "All company roles reviewing an expense",
    searchIntent: "What is inside a Finzola expense detail record",
    sourceRef: "Finzola Product Overview PDF pp. 6-7, 13; finzola.com /expenses/:id",
    keyFacts: [
      { label: "App Route", value: "/expenses/:id" },
      { label: "Documents", value: "Invoice + Payment Proof" },
      { label: "History", value: "Timestamped Actions" },
    ],
    overviewParagraphs: [
      "Every expense has a canonical detail record accessible directly from dashboards, queues, and email deep links.",
    ],
    capabilitiesTitle: "Included Record Data",
    capabilities: [
      "Gross amount, TDS section/rate/amount, and Net Payable calculation.",
      "Original invoice PDF or image alongside extracted line items and GST/VAT data.",
      "Payee bank or UPI details and selected fund pool.",
      "Timestamped approval history, rejection reasons, transaction reference, and payment proof.",
    ],
    controlsParagraphs: [
      "Server checks verify the user belongs to the expense's company and holds permission to view the record.",
    ],
    walkthroughSteps: [
      { step: "Open Expense Link", detail: "Click from ledger, queue, or email Open button." },
      { step: "Inspect Numbers", detail: "Verify gross, TDS, net payable, and line items." },
      { step: "Review Documents", detail: "View invoice PDF and uploaded payment receipt." },
      { step: "Audit History", detail: "Trace who submitted, approved, and paid with timestamps." },
    ],
    faqs: [
      {
        question: "Where is payment proof stored?",
        answer: "Finance attaches the bank receipt or screenshot directly to the expense record so it remains accessible for audits and vendor confirmations.",
      },
    ],
    relatedSlugs: ["/approvals/single-screen-approval", "/payments/attaching-payment-proof", "/trust-and-security/accountable-approval-history"],
    visualKind: "approval",
  },
  {
    slug: "/platform/approvals-queue",
    title: "Approvals Queue",
    eyebrow: "Route: /approvals",
    h1: "Focused Review Queues With Pending & History Tabs",
    lead: "Review assigned expenses with search, filters, single-screen breakdowns, and finance user assignment.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Finzola approvals queue screen overview",
    sourceRef: "Finzola Product Overview PDF p. 6; finzola.com /approvals",
    keyFacts: [
      { label: "App Route", value: "/approvals" },
      { label: "Tabs", value: "Pending & History" },
      { label: "Rule", value: "No Self-Approval" },
    ],
    overviewParagraphs: [
      "The Approvals Queue separates waiting requests from past decisions across Pending and History tabs, giving Approvers instant clarity on what needs action today.",
    ],
    capabilitiesTitle: "Queue Capabilities",
    capabilities: [
      "Pending and History tabs with search and status filters.",
      "Single-screen review showing invoice, TDS, line items, payee, and history.",
      "Assign which Finance user pays upon approval; require written reason on rejection.",
      "Option to add a new vendor from the invoice during approval.",
    ],
    controlsParagraphs: [
      "Approvers only see expenses assigned to them, while Org Admins see the entire company queue. Self-approval is blocked by the server.",
    ],
    walkthroughSteps: [
      { step: "Open Pending Tab", detail: "Review expenses assigned to you." },
      { step: "Verify Invoice & Tax", detail: "Check attached PDF against extracted amounts and TDS." },
      { step: "Assign Finance User", detail: "Select who handles settlement on approval." },
      { step: "Approve or Reject", detail: "Confirm decision or provide required rejection reason." },
    ],
    faqs: [
      {
        question: "Can an Approver approve an expense they submitted themselves?",
        answer: "No. Self-approval is blocked on the server; another approver or an Org Admin must review it.",
      },
    ],
    relatedSlugs: ["/approvals", "/approvals/no-self-approval-rule", "/vendors/creating-vendors-from-real-invoices"],
    visualKind: "approval",
  },
  {
    slug: "/platform/finance-and-payment-queue",
    title: "Finance & Payment Queue",
    eyebrow: "Route: /finance",
    h1: "Turn Approved Expenses Into Verified Payments",
    lead: "Work awaiting payments, record transaction references and proof, track TDS challans, and monitor Petty Cash and Vendor Payment pools.",
    targetAudience: "Finance team members and Org Admins",
    searchIntent: "Finzola finance payment queue workspace",
    sourceRef: "Finzola Product Overview PDF p. 7; finzola.com /finance",
    keyFacts: [
      { label: "App Route", value: "/finance" },
      { label: "Tabs", value: "Awaiting, Paid, TDS" },
      { label: "Urgency", value: "Highlighted in Queue" },
    ],
    overviewParagraphs: [
      "Finance receives a structured queue of approved expenses ready for settlement, with urgent bills highlighted clearly at the top.",
    ],
    capabilitiesTitle: "Finance Queue Capabilities",
    capabilities: [
      "Awaiting payment and Paid tabs searchable by invoice, vendor, TDS amount, or section.",
      "Record transaction reference, payment date (back-dated allowed), and proof attachment.",
      "Reject an invalid approved expense with a reason before payment.",
      "Dedicated TDS Payments tab and real-time Petty Cash / Vendor pool balances.",
    ],
    controlsParagraphs: [
      "At the moment of payment, the database re-verifies that the target fund pool has sufficient balance, preventing overspend even under concurrent payouts.",
    ],
    walkthroughSteps: [
      { step: "Filter Queue", detail: "Review urgent and awaiting-payment items." },
      { step: "Verify Pool & Vendor", detail: "Check available balance and vendor agreement/bank details." },
      { step: "Pay & Upload Proof", detail: "Enter transaction ref, payment date, and bank receipt." },
      { step: "Deposit TDS", detail: "Record challan number and deposit date in the TDS tab." },
    ],
    faqs: [
      {
        question: "Can Finance record a payment made earlier?",
        answer: "Yes. Finzola explicitly allows recording back-dated payment dates alongside the transaction reference and proof.",
      },
    ],
    relatedSlugs: ["/payments", "/platform/tds-payments-tab", "/payments/database-fund-verification"],
    visualKind: "payment",
  },
  {
    slug: "/platform/tds-payments-tab",
    title: "TDS Payments Tab",
    eyebrow: "Finance Compliance",
    h1: "Track Deducted TDS All the Way to the Challan",
    lead: "Keep outstanding and deposited TDS separated per expense so monthly tax deposits and quarterly filings stay accurate.",
    targetAudience: "Finance teams and Indian tax accountants",
    searchIntent: "How Finzola tracks TDS payments and challans",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Location", value: "Finance -> TDS Tab" },
      { label: "Tracking", value: "Challan & Deposit Date" },
      { label: "Export", value: "Dedicated TDS Sheet" },
    ],
    overviewParagraphs: [
      "Deducting TDS on an invoice is only half the compliance job; finance also needs to track which deductions have been deposited to the government.",
      "Finzola lists tax deducted on every expense in a dedicated TDS Payments tab and lets finance mark items deposited with the challan reference and date.",
    ],
    capabilitiesTitle: "TDS Tab Capabilities",
    capabilities: [
      "Lists TDS deducted across all expenses with section codes and vendor details.",
      "Records challan / reference number and date of government deposit.",
      "Cleanly separates Outstanding vs. Deposited TDS ready for filing.",
      "Flows straight into the dedicated TDS sheet of Finzola Excel exports.",
    ],
    controlsParagraphs: [
      "Consistent section tagging from invoice capture through payment prevents manual TDS reconciliation errors at month-end.",
    ],
    walkthroughSteps: [
      { step: "Capture Section", detail: "Select TDS section and rate at expense entry." },
      { step: "Pay Net Amount", detail: "Finance settles net payable to vendor." },
      { step: "Deposit to Govt", detail: "Pay legal TDS challan outside Finzola." },
      { step: "Mark Deposited", detail: "Record challan reference and deposit date in TDS tab." },
    ],
    faqs: [
      {
        question: "Does Finzola include TDS data in Excel exports?",
        answer: "Yes. Role-based Excel exports include a dedicated TDS sheet for clean accounting and tax review.",
      },
    ],
    relatedSlugs: ["/tax", "/tax/tds-challan-and-deposits", "/calculators/tds-and-net-payable-calculator"],
    visualKind: "tds",
  },
  {
    slug: "/platform/vendor-master-workspace",
    title: "Vendor Master Workspace",
    eyebrow: "Route: /vendors",
    h1: "One Clean Vendor Master Per Company",
    lead: "Maintain verified tax IDs, bank and UPI/IBAN details, agreements, contacts, and active status across India and the UAE.",
    targetAudience: "Finance teams, Org Admins, and Approvers",
    searchIntent: "Finzola vendor master workspace overview",
    sourceRef: "Finzola Product Overview PDF p. 8; finzola.com /vendors",
    keyFacts: [
      { label: "App Route", value: "/vendors" },
      { label: "India", value: "GSTIN Fetch, PAN, TAN, UPI" },
      { label: "UAE", value: "TRN, IBAN, SWIFT/BIC" },
    ],
    overviewParagraphs: [
      "Every vendor is stored once per company with tax identifiers, banking credentials, contacts, and agreements so payouts reach the right account and vendor spend totals group accurately.",
    ],
    capabilitiesTitle: "Vendor Master Features",
    capabilities: [
      "India: enter GST number to auto-fetch registered business details, plus PAN, TAN, IFSC, and UPI ID.",
      "UAE: TRN, IBAN, SWIFT/BIC, account holder, and AED or multi-currency settings.",
      "Upload vendor agreements on file so reviewers can inspect terms before paying.",
      "Create new vendors directly from approved invoices and manage active/inactive status.",
    ],
    controlsParagraphs: [
      "Company-scoped vendor masters prevent cross-company vendor leakage while Super Admins retain a cross-company vendor directory.",
    ],
    walkthroughSteps: [
      { step: "Add Vendor", detail: "Enter GSTIN for auto-fetch or input UAE TRN/IBAN details." },
      { step: "Attach Agreement", detail: "Upload signed contract directly to the vendor record." },
      { step: "Link Expenses", detail: "Select registered vendor at capture or create during approval." },
      { step: "Monitor Spend", detail: "Review vendor spending totals in Insights." },
    ],
    faqs: [
      {
        question: "Can we pay a one-off payee without adding a permanent vendor?",
        answer: "Yes. Makers can enter a custom payee with a UPI ID for one-off payments.",
      },
    ],
    relatedSlugs: ["/vendors", "/vendors/india-gst-ready-vendors", "/vendors/uae-vat-ready-vendors"],
    visualKind: "vendor-in",
  },
  {
    slug: "/platform/user-and-spend-limit-management",
    title: "User & Spend Limit Management",
    eyebrow: "Route: /users",
    h1: "Manage Company Users, Roles & Personal Spend Limits",
    lead: "Assign each user's role in the company and configure personal auto-approval limits for both vendor payments and petty cash.",
    targetAudience: "Org Admins and Super Admins",
    searchIntent: "Manage users and spend limits in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 4; finzola.com /users",
    keyFacts: [
      { label: "App Route", value: "/users" },
      { label: "Spend Limits", value: "Vendor & Petty Cash" },
      { label: "Email Edits", value: "Super Admin Only" },
    ],
    overviewParagraphs: [
      "Org Admins manage their company's team inside /users, assigning Maker, Approver, Finance, or Org Admin roles along with two distinct personal spend limits.",
    ],
    capabilitiesTitle: "User Controls",
    capabilities: [
      "Assign per-company roles tailored to each team member's job.",
      "Configure separate personal spend limits for Vendor Payments and Petty Cash.",
      "Enable automatic approval inside limits when pool balance allows.",
    ],
    controlsParagraphs: [
      "Login email changes are restricted exclusively to the Super Admin to protect account identity integrity.",
    ],
    walkthroughSteps: [
      { step: "Open Users", detail: "Navigate to /users as Org Admin." },
      { step: "Assign Role", detail: "Pick Maker, Approver, Finance, or Org Admin." },
      { step: "Set Limits", detail: "Define vendor payment and petty cash auto-approval ceilings." },
      { step: "Save Policy", detail: "Server enforces limits immediately on next submission." },
    ],
    faqs: [
      {
        question: "Why are there two spend limits per user?",
        answer: "Because small everyday petty cash needs differ from vendor invoice payouts, Finzola tracks separate limits for each pool.",
      },
    ],
    relatedSlugs: ["/roles", "/roles/personal-spend-limits", "/roles/org-admin-role"],
    visualKind: "workspace",
  },
  {
    slug: "/platform/expense-insights-workspace",
    title: "Expense Insights Workspace",
    eyebrow: "Route: /expense-insights",
    h1: "Spend Trends, Vendor Totals & Staff Pending Views",
    lead: "Move beyond raw invoice lists with live vendor spend rankings, pending staff requests, and cash-flow planning.",
    targetAudience: "Org Admins, Finance, and leadership",
    searchIntent: "Finzola expense insights workspace",
    sourceRef: "Finzola Product Overview PDF p. 9; finzola.com /expense-insights",
    keyFacts: [
      { label: "App Route", value: "/expense-insights" },
      { label: "Views", value: "Vendors, Staff, Calendar" },
      { label: "Data", value: "Live Rollups" },
    ],
    overviewParagraphs: [
      "Expense Insights brings together vendor spending totals, outstanding requests per staff member, and the interactive Payment Calendar in one planning hub.",
    ],
    capabilitiesTitle: "Insight Views",
    capabilities: [
      "Vendor spending totals grouped cleanly by registered vendor.",
      "Staff pending view showing outstanding requests per person.",
      "Payment Calendar plotting approved unpaid bills by planned payment date.",
    ],
    controlsParagraphs: [
      "All insight totals compute directly from verified company records without manual spreadsheet compilation.",
    ],
    walkthroughSteps: [
      { step: "Open Insights", detail: "Visit /expense-insights." },
      { step: "Inspect Vendors", detail: "Identify highest-spend suppliers." },
      { step: "Check Staff Pending", detail: "Spot bottlenecks in approvals or submissions." },
      { step: "Plan Cash Outflows", detail: "Review Payment Calendar for overdue items." },
    ],
    faqs: [
      {
        question: "How does Finzola group vendor spending?",
        answer: "Every registered vendor record stores normalized tax IDs and names so spend aggregates cleanly per vendor.",
      },
    ],
    relatedSlugs: ["/insights", "/platform/payment-calendar", "/insights/vendor-spending-totals"],
    visualKind: "calendar",
  },
  {
    slug: "/platform/payment-calendar",
    title: "Payment Calendar",
    eyebrow: "Cash Planning",
    h1: "See What Is Due Next, Flagged Overdue or Unplanned",
    lead: "Lay out approved, unpaid expenses by planned payment date so finance never misses a due vendor bill.",
    targetAudience: "Finance teams and Org Admins",
    searchIntent: "Finzola payment calendar for unpaid approved expenses",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Scope", value: "Approved & Unpaid" },
      { label: "Flags", value: "Overdue & Unplanned" },
      { label: "Owner", value: "Finance & Org Admin" },
    ],
    overviewParagraphs: [
      "Approved invoices waiting for settlement represent real upcoming cash commitments. Finzola's Payment Calendar maps every approved unpaid expense onto its planned payment date.",
      "Items whose planned date has passed are flagged overdue, while approved bills lacking a planned date are highlighted as unplanned.",
    ],
    capabilitiesTitle: "Calendar Highlights",
    capabilities: [
      "Timeline view of approved, unpaid vendor and petty cash commitments.",
      "Automatic overdue flagging when planned payment dates pass.",
      "Unplanned flag so no approved invoice slips without a target payout date.",
    ],
    controlsParagraphs: [
      "Once Finance records payment and attaches proof, the expense clears from the unpaid calendar automatically.",
    ],
    walkthroughSteps: [
      { step: "Approve Expense", detail: "Expense enters the Finance awaiting-payment state." },
      { step: "Check Calendar", detail: "Inspect upcoming weekly and monthly payment clusters." },
      { step: "Clear Unplanned", detail: "Assign planned dates to flagged items." },
      { step: "Settle Overdue", detail: "Prioritize highlighted overdue vendor bills." },
    ],
    faqs: [
      {
        question: "Which expenses appear on the Payment Calendar?",
        answer: "Only approved, unpaid expenses appear, keeping focus strictly on committed upcoming cash outflows.",
      },
    ],
    relatedSlugs: ["/insights/payment-calendar-overview", "/insights/flagging-overdue-and-unplanned-expenses", "/payments/awaiting-payment-queue"],
    visualKind: "calendar",
  },
  {
    slug: "/platform/excel-exports-workspace",
    title: "Excel Exports Workspace",
    eyebrow: "Route: /export",
    h1: "Role-Formatted Excel Workbooks With One Click",
    lead: "Generate formatted spreadsheets for Makers, Approvers, Finance, or whole companies, complete with date headers and a dedicated TDS sheet.",
    targetAudience: "All roles and auditors needing spreadsheet packs",
    searchIntent: "Export expenses to Excel in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9; finzola.com /export",
    keyFacts: [
      { label: "App Route", value: "/export" },
      { label: "Formats", value: "Role-Specific .xlsx" },
      { label: "Tax Sheet", value: "Dedicated TDS Tab" },
    ],
    overviewParagraphs: [
      "Accountants and auditors love clean spreadsheets. Finzola builds formatted Excel exports tailored to each role, My Expenses, Approver, and Finance exports, with the chosen date range printed on every sheet.",
    ],
    capabilitiesTitle: "Export Capabilities",
    capabilities: [
      "Role-tailored export layouts matching user permissions.",
      "Date range printed explicitly on every worksheet header.",
      "Dedicated TDS worksheet summarizing deductions and challan status.",
      "Whole-company Super Admin export option.",
    ],
    controlsParagraphs: [
      "Exports respect role permissions so users can only export records they are authorized to view.",
    ],
    walkthroughSteps: [
      { step: "Open Export", detail: "Navigate to /export." },
      { step: "Pick Date Range", detail: "Choose reporting period." },
      { step: "Generate Workbook", detail: "Download formatted Excel workbook." },
      { step: "Review TDS Sheet", detail: "Verify dedicated TDS tab for monthly reconciliation." },
    ],
    faqs: [
      {
        question: "Can a Super Admin export an entire company at once?",
        answer: "Yes. Super Admins have whole-company Excel export capabilities across any registered company.",
      },
    ],
    relatedSlugs: ["/insights/role-formatted-excel-exports", "/insights/dedicated-tds-excel-worksheet", "/platform/scheduled-reports-workspace"],
    visualKind: "calendar",
  },
  {
    slug: "/platform/scheduled-reports-workspace",
    title: "Scheduled Reports Workspace",
    eyebrow: "Route: /scheduled-reports",
    h1: "Automated Financial Reports Delivered on Your Schedule",
    lead: "Send recurring reports daily, weekly, bi-weekly, or monthly to any recipient list, or dispatch one-time custom section packs.",
    targetAudience: "Org Admins, Finance leads, and Super Admins",
    searchIntent: "Schedule automated expense reports in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9; finzola.com /scheduled-reports",
    keyFacts: [
      { label: "App Route", value: "/scheduled-reports" },
      { label: "Schedules", value: "7 Schedule Options" },
      { label: "Custom", value: "One-Time Reports" },
    ],
    overviewParagraphs: [
      "Stakeholders and external accountants do not need to log in every Monday to check spend. Scheduled reports deliver selected sections directly to any email recipients.",
    ],
    capabilitiesTitle: "Supported Report Schedules",
    capabilities: [
      "Every day, Every week, and Every 2 weeks.",
      "Monthly, 1st of the month, 15th of the month, last day, or any custom date.",
      "One-time custom report sending with selectable sections.",
    ],
    controlsParagraphs: [
      "Configured by Org Admins per company or across the platform by Super Admins.",
    ],
    walkthroughSteps: [
      { step: "Open Scheduled Reports", detail: "Visit /scheduled-reports." },
      { step: "Pick Schedule", detail: "Select daily, weekly, bi-weekly, or monthly schedule." },
      { step: "Choose Sections & Recipients", detail: "Define what data is included and who receives it." },
      { step: "Activate Schedule", detail: "Reports arrive automatically without manual compilation." },
    ],
    faqs: [
      {
        question: "Can recipients who never log in to Finzola receive scheduled reports?",
        answer: "Yes. Scheduled reports and exports can be addressed to any recipient email addresses such as external auditors or leadership.",
      },
    ],
    relatedSlugs: ["/insights/scheduled-email-reports", "/insights/monthly-report-schedules-1st-15th-last-day-and-custom", "/notifications/bundled-email-digests"],
    visualKind: "digest",
  },
  {
    slug: "/platform/company-and-platform-activity-logs",
    title: "Company & Platform Activity Logs",
    eyebrow: "Route: /logs",
    h1: "Searchable Record of Logins & Significant Actions",
    lead: "Audit who logged in, changed policies, approved expenses, or updated settings across each company and the entire platform.",
    targetAudience: "Org Admins, Super Admins, and internal audit teams",
    searchIntent: "Finzola activity logs and audit trail viewer",
    sourceRef: "Finzola Product Overview PDF pp. 11, 13; finzola.com /logs",
    keyFacts: [
      { label: "App Route", value: "/logs" },
      { label: "Scope", value: "Company & Platform" },
      { label: "Search", value: "Filterable Events" },
    ],
    overviewParagraphs: [
      "Alongside per-expense approval history, Finzola maintains searchable activity logs for logins and significant administrative or financial actions.",
    ],
    capabilitiesTitle: "Logged Events",
    capabilities: [
      "User authentication and login records.",
      "Role, spend limit, and approval policy updates.",
      "Company-scoped logs (/logs) and platform-wide Super Admin logs (/super-admin/logs).",
    ],
    controlsParagraphs: [
      "Logs remain strictly isolated per company for Org Admins, while Super Admins audit across the platform.",
    ],
    walkthroughSteps: [
      { step: "Open Logs", detail: "Navigate to /logs as Org Admin." },
      { step: "Search Events", detail: "Filter by user or significant action." },
      { step: "Cross-Check Expense", detail: "Pair log timestamps with expense approval history." },
      { step: "Export if Needed", detail: "Use API logs scope for external SIEM or BI archiving." },
    ],
    faqs: [
      {
        question: "Can activity logs be read via the Data Platform API?",
        answer: "Yes. 'logs' is one of the 7 selectable API key scopes.",
      },
    ],
    relatedSlugs: ["/trust-and-security/audit-logs-for-logins-and-actions", "/integrations/scoped-api-keys", "/platform/super-admin-console"],
    visualKind: "security",
  },
  {
    slug: "/platform/external-data-and-webhooks",
    title: "External Data & Webhooks",
    eyebrow: "Route: /external-data",
    h1: "Ingest Expenses From External Systems via Webhook",
    lead: "Generate a per-company webhook URL and key to bring external expenses in, inspect synced records separately, and revoke anytime.",
    targetAudience: "Org Admins and integration engineers",
    searchIntent: "Finzola external expense webhook workspace",
    sourceRef: "Finzola Product Overview PDF p. 12; finzola.com /external-data",
    keyFacts: [
      { label: "App Route", value: "/external-data" },
      { label: "Scope", value: "Per-Company Key" },
      { label: "Control", value: "Instant Revocation" },
    ],
    overviewParagraphs: [
      "Organizations generating expenses in external ERPs, travel tools, or e-commerce systems can push records into Finzola using a company-specific webhook URL and secret key.",
    ],
    capabilitiesTitle: "Webhook Workspace Controls",
    capabilities: [
      "Generate unique webhook URL and authentication key per company.",
      "View synced external expenses in a dedicated separated list.",
      "Revoke any webhook connection immediately if credentials rotate.",
    ],
    controlsParagraphs: [
      "Inbound webhook data runs through Finzola's company isolation and validation checks.",
    ],
    walkthroughSteps: [
      { step: "Generate Webhook", detail: "Create company webhook URL and key in /external-data." },
      { step: "Configure Source", detail: "Point external system to the generated endpoint." },
      { step: "Inspect Synced List", detail: "Review inbound expenses separately." },
      { step: "Rotate or Revoke", detail: "Disable connection anytime in one click." },
    ],
    faqs: [
      {
        question: "Are webhook-synced expenses mixed blindly with manual submissions?",
        answer: "No. Synced expenses are listed separately so teams can verify inbound records cleanly.",
      },
    ],
    relatedSlugs: ["/integrations/external-expense-webhook", "/integrations/data-platform-api", "/integrations"],
    visualKind: "api",
  },
  {
    slug: "/platform/company-settings-panel",
    title: "Company Settings Panel",
    eyebrow: "Route: /settings",
    h1: "Configure Company Notification & Approval Rules",
    lead: "Control whether email digests arrive instantly or every 10 minutes, and decide whether hand-edited AI invoices retain auto-approval.",
    targetAudience: "Org Admins",
    searchIntent: "Company settings inside Finzola Expense Manager",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6, 10; finzola.com /settings",
    keyFacts: [
      { label: "App Route", value: "/settings" },
      { label: "Emails", value: "Instant or 10-min Batch" },
      { label: "AI Edits", value: "Configurable Policy" },
    ],
    overviewParagraphs: [
      "Every company in Finzola operates slightly differently. The Company Settings screen lets Org Admins tune notification schedule and auto-approval rules for manual invoice edits.",
    ],
    capabilitiesTitle: "Configurable Settings",
    capabilities: [
      "Choose instant team emails or 10-minute bundled email digests.",
      "Toggle whether an expense whose AI-read values were manually edited still qualifies for auto-approval.",
      "Coordinate with Super Admin global defaults and org-admin approval policies.",
    ],
    controlsParagraphs: [
      "Welcome, password, and account security emails always dispatch automatically regardless of digest schedule.",
    ],
    walkthroughSteps: [
      { step: "Open Settings", detail: "Navigate to /settings as Org Admin." },
      { step: "Set Email Schedule", detail: "Pick instant or 10-minute batching." },
      { step: "Set AI-Edit Rule", detail: "Decide if edited AI values require human approval." },
      { step: "Save Changes", detail: "Updated rules take effect immediately." },
    ],
    faqs: [
      {
        question: "What happens if a maker edits an AI-extracted invoice amount?",
        answer: "Depending on the company setting, it can either remain eligible for auto-approval (if within limits) or require explicit human review.",
      },
    ],
    relatedSlugs: ["/approvals/manual-edits-policy", "/notifications/instant-vs-10-minute-batched-email-settings", "/roles/org-admin-role"],
    visualKind: "approval",
  },
  {
    slug: "/platform/super-admin-console",
    title: "Super Admin Console",
    eyebrow: "Route: /super-admin/*",
    h1: "Run Every Company From One Console",
    lead: "Onboard companies, review cross-company approvals and top-ups, set global defaults, edit email templates, configure SMTP/storage, and issue API keys.",
    targetAudience: "Platform Super Administrators",
    searchIntent: "Finzola super admin console capabilities",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/*",
    keyFacts: [
      { label: "Scope", value: "All Companies" },
      { label: "Modules", value: "13 Console Areas" },
      { label: "Governance", value: "Global Defaults & API" },
    ],
    overviewParagraphs: [
      "The Super Admin console oversees every entity running on Finzola, from approving new registration requests and editing system HTML email templates to reviewing platform-wide analytics.",
    ],
    capabilitiesTitle: "10 Super Admin Capabilities",
    capabilities: [
      "Company onboarding (approve/reject requests or create directly) & Users across companies.",
      "Cross-company approvals & petty-cash top-up review queue.",
      "Platform analytics (monthly trends, spend by company/category, top submitters).",
      "Global defaults, org-admin approval policy toggles, email templates, SMTP/cloud storage, activity logs, and cross-company vendors/exports.",
    ],
    controlsParagraphs: [
      "Only Super Admins can alter a user's login email or generate multi-company Data Platform API keys.",
    ],
    walkthroughSteps: [
      { step: "Review Requests", detail: "Approve incoming company registrations." },
      { step: "Set Global Defaults", detail: "Configure default petty cash limit and max invoice age." },
      { step: "Monitor Cross-Company Queue", detail: "Action pending top-ups and expenses." },
      { step: "Manage Infrastructure", detail: "Configure SMTP, cloud storage, and API platforms." },
    ],
    faqs: [
      {
        question: "Can Super Admins edit system email templates?",
        answer: "Yes. Super Admins can edit both the subject and HTML body of system emails using listed template variables.",
      },
    ],
    relatedSlugs: ["/roles/super-admin-role", "/integrations/super-admin-onboarding", "/integrations/super-admin-email-templates-editor"],
    visualKind: "workspace",
  },
  {
    slug: "/platform/installable-pwa-and-multi-device-experience",
    title: "Installable PWA & Multi-Device Experience",
    eyebrow: "Mobile & Desktop App",
    h1: "Install Finzola Like a Native App on Any Device",
    lead: "Add Finzola to a phone or desktop home screen with standalone display, automatic updates, and clean horizontally scrolling tables.",
    targetAudience: "Field staff, traveling approvers, and finance users",
    searchIntent: "Finzola PWA mobile and desktop installation",
    sourceRef: "Finzola Product Overview PDF p. 13; manifest.webmanifest",
    keyFacts: [
      { label: "Display Mode", value: "Standalone PWA" },
      { label: "Updates", value: "Automatic" },
      { label: "Hosting", value: "Managed Cloud" },
    ],
    overviewParagraphs: [
      "Approvals and invoice uploads happen on the move. Finzola ships as an installable Progressive Web App with responsive layouts and cleanly scrolling tables across phones, tablets, and desktops.",
    ],
    capabilitiesTitle: "Cross-Device Highlights",
    capabilities: [
      "Add to phone or desktop home screen directly from the browser.",
      "Opens in standalone app mode with automatic silent updates.",
      "Responsive tables engineered to scroll cleanly on narrow viewports.",
      "Zero local installation or IT maintenance required.",
    ],
    controlsParagraphs: [
      "All security, session, and database isolation controls operate identically whether accessed in browser or installed PWA mode.",
    ],
    walkthroughSteps: [
      { step: "Open finzola.com", detail: "Visit the web app on Chrome, Edge, or Safari." },
      { step: "Install App", detail: "Choose Add to Home Screen or Install App." },
      { step: "Launch Standalone", detail: "Open Finzola directly from your app launcher." },
      { step: "Snap & Upload", detail: "Upload invoice photos cleanly from mobile." },
    ],
    faqs: [
      {
        question: "Do users need to manually download updates for the installed Finzola app?",
        answer: "No. As a cloud-hosted PWA, Finzola updates itself automatically.",
      },
    ],
    relatedSlugs: ["/trust-and-security/installable-pwa-app", "/trust-and-security/works-cleanly-on-phones-tablets-and-desktops", "/trust-and-security/managed-cloud-hosting"],
    visualKind: "lifecycle",
  },
];

export const PLATFORM_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("platform", t)
);

