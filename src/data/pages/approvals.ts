import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/approvals",
    title: "Approvals",
    eyebrow: "04 / Approvals",
    h1: "Fast Decisions, With the Full Picture",
    lead: "Approvers see a focused queue of waiting requests with everything needed on one screen, backed by configurable company and server-side approval rules.",
    layoutVariant: "hub",
    targetAudience: "Approvers, Org Admins, and Super Admins",
    searchIntent: "Finzola expense approval workflow and rules",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "UI", value: "Single-Screen Review" },
      { label: "Tabs", value: "Pending & History" },
      { label: "Rules", value: "4 Configurable Policies" },
    ],
    overviewParagraphs: [
      "Approval bottlenecks happen when reviewers lack the invoice PDF, TDS breakdown, or vendor context on one page. Finzola puts gross amount, TDS deduction, net payable, invoice file, line items, payee, and history together.",
      "Meanwhile, configurable policies let companies automate routine within-limit bills while protecting high-risk exceptions.",
    ],
    capabilitiesTitle: "Approval Capabilities",
    capabilities: [
      "Auto-approval within personal spend limits and available fund pool balance.",
      "Company-configurable policy for manual edits to AI-read invoice values.",
      "Optional Super Admin toggle requiring approval for every Org Admin expense.",
      "Server-enforced block preventing anyone from approving their own submission.",
    ],
    controlsParagraphs: [
      "Approving assigns which Finance user will pay; rejecting requires a written reason emailed automatically to the Maker.",
    ],
    walkthroughSteps: [
      { step: "Open Pending Tab", detail: "See expenses assigned to you (or whole company for Org Admin)." },
      { step: "Inspect Everything", detail: "Review gross, TDS, net, invoice PDF, and line items." },
      { step: "Select Finance User", detail: "Assign who pays upon approval." },
      { step: "Decide", detail: "Approve to Finance or Reject with required reason." },
    ],
    faqs: [
      {
        question: "What happens if I reject an expense?",
        answer: "Finzola requires a written rejection reason, which is emailed directly to the Maker.",
      },
    ],
    relatedSlugs: ["/approvals/single-screen-approval", "/approvals/auto-approval-within-limits", "/approvals/no-self-approval-rule", "/approvals/org-admin-approval-toggle"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/single-screen-approval",
    title: "Single-Screen Approval",
    eyebrow: "Reviewer UX",
    h1: "Everything Needed to Approve or Reject on One Screen",
    lead: "Review gross amount, TDS deduction, net payable, invoice PDF, line items, payee details, and full approval history without switching tabs.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Single screen approval view in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "Example Gross", value: "₹ 1,18,000.00" },
      { label: "Example TDS", value: "− ₹ 2,000.00 (194C)" },
      { label: "Example Net", value: "₹ 1,16,000.00" },
    ],
    overviewParagraphs: [
      "Busy managers approve faster when zero context is hidden. The Finzola Expense Details screen shows financial math, attached invoice, itemized rows, and finance user assignment side by side.",
    ],
    capabilitiesTitle: "Displayed Decision Elements",
    capabilities: [
      "Gross amount, TDS section/rate/amount, and Net payable.",
      "Direct invoice file preview/download (e.g., invoice.pdf).",
      "Extracted line items, payee information, and full approval history.",
      "Send to finance for payment selector + Reject / Approve actions.",
    ],
    controlsParagraphs: [
      "Rejecting prompts for a required explanation; approving validates fund pool balance before advancing.",
    ],
    walkthroughSteps: [
      { step: "Open Item", detail: "Select pending expense from /approvals or email link." },
      { step: "Compare Math & PDF", detail: "Check ₹1,18,000 gross, TDS 194C, and ₹1,16,000 net." },
      { step: "Pick Finance User", detail: "Select the Finance user responsible for settlement." },
      { step: "Commit Decision", detail: "Click Approve or Reject with reason." },
    ],
    faqs: [
      {
        question: "Who chooses which Finance user pays an approved expense?",
        answer: "The Approver selects the paying Finance user right on the approval screen.",
      },
    ],
    relatedSlugs: ["/approvals/gross-tds-and-net-payable-breakdown-review", "/approvals/assigning-the-finance-user-on-approval", "/approvals/required-rejection-reasons"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/gross-tds-and-net-payable-breakdown-review",
    title: "Gross, TDS & Net Payable Breakdown Review",
    eyebrow: "Financial Accuracy",
    h1: "Verify Gross, Tax Deducted & Net Vendor Payout Before Approving",
    lead: "Spot tax classification errors before money leaves the company by inspecting exact gross, TDS, and net figures during approval.",
    targetAudience: "Approvers and Controllers",
    searchIntent: "Reviewing TDS breakdown during expense approval",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "Gross", value: "Total Invoice Value" },
      { label: "Deduction", value: "TDS Section & Rate" },
      { label: "Net", value: "Vendor Payout Amount" },
    ],
    overviewParagraphs: [
      "Approving a bill without checking tax deductions creates downstream challan errors. Finzola moves the TDS section, rate, deducted amount, and net payable to the top of the approval card.",
    ],
    capabilitiesTitle: "Review Checkpoints",
    capabilities: [
      "Verify TDS section matches the service nature (e.g., 194C vs. 194J).",
      "Confirm deducted amount aligns with taxable base.",
      "Check net payable against Vendor Payment pool availability.",
    ],
    controlsParagraphs: [
      "If the TDS section is wrong, Approvers reject with a note so the Maker corrects before payment.",
    ],
    walkthroughSteps: [
      { step: "Read Gross", detail: "Match gross total against attached PDF invoice." },
      { step: "Check TDS Line", detail: "Confirm section (e.g., 194C @ 2%) and ₹2,000 deduction." },
      { step: "Confirm Net", detail: "Verify ₹1,16,000 net payable." },
      { step: "Approve or Reject", detail: "Route valid bill to Finance or request correction." },
    ],
    faqs: [
      {
        question: "Can Finance check TDS breakdowns after approval?",
        answer: "Yes. Finance can search the payment queue by TDS amount or section and track deposits in the TDS Payments tab.",
      },
    ],
    relatedSlugs: ["/capture/automatic-tds-and-net-payable-math", "/tax", "/calculators/tds-and-net-payable-calculator"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/reviewing-attached-invoices-and-line-items",
    title: "Reviewing Attached Invoices & Line Items",
    eyebrow: "Audit Visibility",
    h1: "Inspect the Source Invoice & Every Extracted Line Item Together",
    lead: "Verify unit costs, quantities, and tax lines directly against the supplier document before releasing funds.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Inspect invoice file and line items in Finzola approvals",
    sourceRef: "Finzola Product Overview PDF pp. 5-6",
    keyFacts: [
      { label: "Source", value: "Original PDF/Image" },
      { label: "Items", value: "Extracted Line Rows" },
      { label: "Agreement", value: "Linked on Vendor" },
    ],
    overviewParagraphs: [
      "Having both the original invoice attachment and extracted line items on one screen speeds up verification and catches non-compliant charges early.",
    ],
    capabilitiesTitle: "Visual Inspection Benefits",
    capabilities: [
      "One-click access to original invoice PDF or image.",
      "Line-item descriptions and amounts summarized cleanly.",
      "Cross-check vendor agreement terms stored on the vendor record.",
    ],
    controlsParagraphs: [
      "Attached invoices remain permanently archived with the expense record and payment proof.",
    ],
    walkthroughSteps: [
      { step: "Open Invoice File", detail: "Click invoice.pdf link on approval card." },
      { step: "Verify Line Items", detail: "Confirm quantities and descriptions match scope." },
      { step: "Check Vendor Terms", detail: "Consult vendor agreement if reviewing contract spend." },
      { step: "Approve", detail: "Move verified expense to Finance." },
    ],
    faqs: [
      {
        question: "Are vendor agreements accessible during payment and approval reviews?",
        answer: "Yes. Vendor agreements uploaded to the vendor master remain ready to view whenever a payment is reviewed.",
      },
    ],
    relatedSlugs: ["/capture/line-item-extraction", "/vendors/vendor-agreements-on-file", "/approvals/single-screen-approval"],
    visualKind: "capture",
  },
  {
    slug: "/approvals/inspecting-payee-and-full-approval-history",
    title: "Inspecting Payee & Full Approval History",
    eyebrow: "Traceability",
    h1: "See Every Previous Step & Edit Before You Sign Off",
    lead: "Each approval view surfaces payee details alongside the complete timestamped approval history so reviewers never decide blindly.",
    targetAudience: "Approvers, Org Admins, and Finance",
    searchIntent: "View expense approval history in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6, 13",
    keyFacts: [
      { label: "History", value: "Every Action Logged" },
      { label: "Payee", value: "Vendor or UPI Shown" },
      { label: "Audit", value: "Who & When" },
    ],
    overviewParagraphs: [
      "Knowing who submitted an expense, whether AI values were altered, and any earlier remarks ensures high-trust decisions across distributed teams.",
    ],
    capabilitiesTitle: "Included Context",
    capabilities: [
      "Full payee identity (registered vendor or custom UPI payee).",
      "Chronological approval history recording every action and user.",
      "Visible across Approvals, Finance queue, and Expense Detail.",
    ],
    controlsParagraphs: [
      "Approval history cannot be wiped or rewritten by Makers, keeping audit trails trustworthy.",
    ],
    walkthroughSteps: [
      { step: "Inspect Payee", detail: "Confirm registered supplier or one-off UPI recipient." },
      { step: "Read History", detail: "Check submission timestamp and notes." },
      { step: "Verify Policy", detail: "Confirm compliance with company rules." },
      { step: "Record Decision", detail: "Add your approval or rejection to the timeline." },
    ],
    faqs: [
      {
        question: "Does approval history also show who paid the expense later?",
        answer: "Yes. Full lifecycle history records submission, approval, payment reference, and proof attachment.",
      },
    ],
    relatedSlugs: ["/trust-and-security/accountable-approval-history", "/platform/expense-detail-record", "/approvals/pending-and-history-approval-tabs"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/assigning-the-finance-user-on-approval",
    title: "Assigning The Finance User On Approval",
    eyebrow: "Clear Handoff",
    h1: "Route Approved Bills Straight to the Right Finance User",
    lead: "When approving an expense, pick the specific Finance team member responsible for executing and documenting payment.",
    targetAudience: "Approvers and Finance leads",
    searchIntent: "Assign finance user when approving expense in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3-4, 6",
    keyFacts: [
      { label: "Action", value: "Select Finance User" },
      { label: "Trigger", value: "Upon Approval" },
      { label: "Alert", value: "Notifies Finance" },
    ],
    overviewParagraphs: [
      "In multi-person finance departments, ambiguity over who pays an approved bill causes late vendor settlements. Finzola builds Finance user assignment directly into the approval action.",
    ],
    capabilitiesTitle: "Handoff Advantages",
    capabilities: [
      "Dropdown selector right above the Approve button.",
      "Notifies Finance immediately via in-app alert and email digest.",
      "Creates unambiguous ownership in the Awaiting Payment queue.",
    ],
    controlsParagraphs: [
      "Only authorized Finance users (or Org Admins) inside that company appear for payout assignment.",
    ],
    walkthroughSteps: [
      { step: "Review Expense", detail: "Validate invoice and net payable." },
      { step: "Pick Finance User", detail: "Choose from company Finance team dropdown." },
      { step: "Click Approve", detail: "Lock approval and dispatch to payment queue." },
      { step: "Finance Acts", detail: "Assigned Finance user pays and uploads proof." },
    ],
    faqs: [
      {
        question: "Does Finance receive an email when an expense is approved for them to pay?",
        answer: "Yes. Approved and auto-approved events notify Finance, Org Admin, and the Maker.",
      },
    ],
    relatedSlugs: ["/roles/finance-role", "/payments/awaiting-payment-queue", "/notifications/role-based-notification-event-matrix"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/required-rejection-reasons",
    title: "Required Rejection Reasons",
    eyebrow: "Constructive Control",
    h1: "Every Rejection Requires a Clear Reason Emailed to the Maker",
    lead: "Eliminate silent rejections by requiring Approvers and Finance to state why an expense was declined.",
    targetAudience: "Approvers, Finance, and Makers",
    searchIntent: "Rejection reasons workflow in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 6-7",
    keyFacts: [
      { label: "Requirement", value: "Reason Required" },
      { label: "Delivery", value: "Emailed to Maker" },
      { label: "Who Can Reject", value: "Approver or Finance" },
    ],
    overviewParagraphs: [
      "Nothing frustrates staff more than seeing an expense rejected with zero explanation. Finzola enforces a required rejection reason whenever an Approver or Finance user declines an expense.",
    ],
    capabilitiesTitle: "Rejection Workflow",
    capabilities: [
      "Cannot submit a rejection without entering a reason.",
      "Reason is emailed automatically to the Maker and visible to Org Admins.",
      "Allows Maker to correct issues and resubmit without duplicate invoice lockouts.",
    ],
    controlsParagraphs: [
      "Rejection reasons stay permanently stored in the expense history for audit clarity.",
    ],
    walkthroughSteps: [
      { step: "Click Reject", detail: "Initiate rejection on Approvals or Finance queue." },
      { step: "Enter Reason", detail: "Specify missing GSTIN, wrong TDS code, or duplicate." },
      { step: "Notify Maker", detail: "Finzola emails the reason straight to the Maker." },
      { step: "Clean Resubmit", detail: "Maker fixes and resubmits cleanly." },
    ],
    faqs: [
      {
        question: "Can Finance also reject an expense with a reason?",
        answer: "Yes. Finance can reject an approved expense with a reason before it is marked paid.",
      },
    ],
    relatedSlugs: ["/approvals/rejection-notification-and-correction-loop", "/capture/resubmitting-rejected-expenses-cleanly", "/payments/rejecting-approved-expenses-before-payment"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/pending-and-history-approval-tabs",
    title: "Pending & History Approval Tabs",
    eyebrow: "Queue Organization",
    h1: "Separate Active Decisions From Past Approval History",
    lead: "Keep daily review queues clean with dedicated Pending and History tabs featuring fast search and filters.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Pending and history tabs in Finzola approvals",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "Tab 1", value: "Pending Queue" },
      { label: "Tab 2", value: "Decided History" },
      { label: "Tools", value: "Search & Filters" },
    ],
    overviewParagraphs: [
      "Approvers want a clean inbox of what needs a decision right now, plus instant lookup for past approvals or rejections when vendors ask questions.",
    ],
    capabilitiesTitle: "Tab Organization",
    capabilities: [
      "Pending tab displays only items currently waiting for decision.",
      "History tab preserves all previously approved and rejected items.",
      "Search and filters help locate specific invoices or submitters fast.",
    ],
    controlsParagraphs: [
      "Approvers see items assigned to them, while Org Admins gain company-wide visibility across both tabs.",
    ],
    walkthroughSteps: [
      { step: "Clear Pending", detail: "Work waiting items down to zero." },
      { step: "Switch to History", detail: "Audit past decisions anytime." },
      { step: "Filter Results", detail: "Search by vendor, invoice, or status." },
      { step: "Open Detail", detail: "Review full approval log on any historical item." },
    ],
    faqs: [
      {
        question: "Can an Approver view expenses assigned to a different Approver?",
        answer: "Standard Approvers see only expenses assigned to them; Org Admins see the entire company's approvals.",
      },
    ],
    relatedSlugs: ["/approvals/approver-vs-org-admin-queue-scope", "/platform/approvals-queue", "/approvals/approval-search-and-filters"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/approval-search-and-filters",
    title: "Approval Search & Filters",
    eyebrow: "Fast Lookup",
    h1: "Find Any Pending or Decided Expense in Seconds",
    lead: "Filter both Pending and History approval tabs to locate urgent invoices, specific submitters, or historical decisions.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Search and filter Finzola approval queues",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "Available In", value: "Pending & History" },
      { label: "Audience", value: "Approvers & Admins" },
      { label: "Mobile", value: "Responsive UI" },
    ],
    overviewParagraphs: [
      "High-volume companies process dozens of supplier bills each week. Built-in search and filters across Pending and History tabs prevent scrolling fatigue.",
    ],
    capabilitiesTitle: "Search Benefits",
    capabilities: [
      "Locate specific vendor bills quickly during month-end close.",
      "Verify past rejection reasons or approval timestamps.",
      "Combine with urgency indicators to action priority invoices first.",
    ],
    controlsParagraphs: [
      "Search results obey company isolation and role visibility strictly.",
    ],
    walkthroughSteps: [
      { step: "Open /approvals", detail: "Select Pending or History tab." },
      { step: "Enter Query", detail: "Filter by invoice, vendor, or status." },
      { step: "Open Record", detail: "Inspect single-screen details." },
      { step: "Export if Needed", detail: "Pull Approver Excel export from /export." },
    ],
    faqs: [
      {
        question: "Can Approvers export their approval data to Excel?",
        answer: "Yes. Finzola includes a dedicated Approver export format inside /export.",
      },
    ],
    relatedSlugs: ["/approvals/pending-and-history-approval-tabs", "/insights/approver-excel-export", "/platform/approvals-queue"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/approver-vs-org-admin-queue-scope",
    title: "Approver Vs. Org Admin Queue Scope",
    eyebrow: "Visibility Boundaries",
    h1: "Assigned Queues for Approvers, Full Visibility for Org Admins",
    lead: "Understand exactly which expenses appear to department Approvers versus company-wide Org Admins.",
    targetAudience: "Org Admins and Approvers",
    searchIntent: "Difference between Approver and Org Admin queue in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 6",
    keyFacts: [
      { label: "Approver Sees", value: "Assigned Expenses" },
      { label: "Org Admin Sees", value: "Whole Company" },
      { label: "Super Admin Sees", value: "All Companies" },
    ],
    overviewParagraphs: [
      "Department managers only need to see expenses routed to them, whereas Org Admins require whole-company oversight to spot bottlenecks or step in during absences.",
    ],
    capabilitiesTitle: "Scoped Queue Visibility",
    capabilities: [
      "Approvers view only expenses explicitly routed to them.",
      "Org Admins view every expense across the entire active company.",
      "Super Admins view a cross-company queue across all onboarded entities.",
    ],
    controlsParagraphs: [
      "Row visibility is enforced on the backend database query per role and company.",
    ],
    walkthroughSteps: [
      { step: "Assign Approvers", detail: "Grant Approver role to department leads." },
      { step: "Designate Org Admin", detail: "Grant Org Admin role to company controller." },
      { step: "Route Expenses", detail: "Makers pick their relevant Approver." },
      { step: "Step In Anytime", detail: "Org Admin monitors whole queue." },
    ],
    faqs: [
      {
        question: "Can an Org Admin approve an expense on behalf of an absent Approver?",
        answer: "Yes. Org Admins see the whole company and can approve and pay (subject to org-admin self-submission rules).",
      },
    ],
    relatedSlugs: ["/roles/approver-role", "/roles/org-admin-role", "/approvals/cross-company-super-admin-approvals"],
    visualKind: "workspace",
  },
  {
    slug: "/approvals/auto-approval-within-limits",
    title: "Auto-Approval Within Limits",
    eyebrow: "Smart Automation",
    h1: "Auto-Approve Routine Spend Inside User Limits & Fund Balances",
    lead: "Expenses within a user's personal spend limit and available fund pool balance bypass manual queues and route straight to Finance.",
    targetAudience: "Org Admins, Makers, and Finance",
    searchIntent: "How auto-approval works in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3-4, 6",
    keyFacts: [
      { label: "Gate 1", value: "Personal Spend Limit" },
      { label: "Gate 2", value: "Fund Pool Balance" },
      { label: "Result", value: "Direct to Finance" },
    ],
    overviewParagraphs: [
      "Routine stationery, courier fees, or pre-authorized small bills shouldn't stall waiting for a manager click. Finzola checks both the user's personal limit (petty cash or vendor) and the fund pool balance automatically.",
    ],
    capabilitiesTitle: "Auto-Approval Safeguards",
    capabilities: [
      "Dual check: personal spend limit AND real-time pool balance.",
      "Separate personal thresholds for Vendor Payments and Petty Cash.",
      "Respects company AI-edit policy and Org Admin approval toggle.",
      "Server-verified on every write, never solely on the frontend.",
    ],
    controlsParagraphs: [
      "Auto-approved items remain fully auditable and Finance can still reject invalid submissions prior to payment.",
    ],
    walkthroughSteps: [
      { step: "Configure Limits", detail: "Org Admin sets user's vendor & petty cash limits." },
      { step: "Submit Expense", detail: "Maker uploads invoice below limit." },
      { step: "Verify Pool & Edits", detail: "Server checks balance and manual-edit rule." },
      { step: "Fast-Track", detail: "Expense routes directly to Finance payment queue." },
    ],
    faqs: [
      {
        question: "Does auto-approval bypass Petty Cash or Vendor Payment pool limits?",
        answer: "Never. Both the personal spend limit and the fund pool balance must permit the expense.",
      },
    ],
    relatedSlugs: ["/roles/personal-spend-limits", "/approvals/auto-approval-and-fund-balance-verification", "/approvals/manual-edits-policy"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/auto-approval-and-fund-balance-verification",
    title: "Auto-Approval & Fund Balance Verification",
    eyebrow: "Budget Guardrail",
    h1: "Auto-Approval Stops Automatically When Fund Pools Run Low",
    lead: "Even within a user's personal spend limit, Finzola checks live Petty Cash and Vendor pool balances before granting auto-approval.",
    targetAudience: "Finance controllers and Org Admins",
    searchIntent: "Fund balance check on auto-approval in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6-7, 13",
    keyFacts: [
      { label: "Check Point", value: "Submission & Payment" },
      { label: "Pools", value: "Petty Cash & Vendor" },
      { label: "Layer", value: "Database Enforced" },
    ],
    overviewParagraphs: [
      "Personal spend limits prevent individual overspend, while fund pools protect total company liquidity. Finzola couples both checks together.",
    ],
    capabilitiesTitle: "Coupled Protection",
    capabilities: [
      "Prevents auto-approval from draining an exhausted pool silently.",
      "Displays clear remaining balance messages when limits are exceeded.",
      "Prompts Finance or Approvers to request a Petty Cash top-up when needed.",
    ],
    controlsParagraphs: [
      "Database-level checks prevent race conditions when multiple Makers submit simultaneously.",
    ],
    walkthroughSteps: [
      { step: "Check Personal Limit", detail: "Verify submission is under user's ceiling." },
      { step: "Query Pool Balance", detail: "Check Petty Cash or Vendor pool balance in DB." },
      { step: "Evaluate", detail: "Auto-approve only if both checks pass." },
      { step: "Top Up if Low", detail: "Raise top-up request to Super Admin when needed." },
    ],
    faqs: [
      {
        question: "What message appears if a Vendor Payment exceeds available balance?",
        answer: "Approvals and payments that exceed available balance are blocked with a clear message showing what is available.",
      },
    ],
    relatedSlugs: ["/payments/database-fund-verification", "/payments/petty-cash-top-up-requests", "/approvals/auto-approval-within-limits"],
    visualKind: "payment",
  },
  {
    slug: "/approvals/manual-edits-policy",
    title: "Manual Edits Policy",
    eyebrow: "AI Governance",
    h1: "Control Whether Hand-Edited AI Invoices Qualify for Auto-Approval",
    lead: "Each company chooses in Settings whether an expense whose AI-extracted values were edited manually still qualifies for auto-approval.",
    targetAudience: "Org Admins and internal auditors",
    searchIntent: "Manual edits rule for AI extracted invoices in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 6",
    keyFacts: [
      { label: "Scope", value: "Per Company" },
      { label: "Trigger", value: "Edited AI Values" },
      { label: "Controlled In", value: "Company Settings" },
    ],
    overviewParagraphs: [
      "AI extraction reads invoice amounts directly from the document. If a submitter manually alters those extracted numbers, some companies want a human Approver to verify why.",
      "Finzola gives every company an explicit toggle to allow or block auto-approval on manually edited expenses.",
    ],
    capabilitiesTitle: "Policy Benefits",
    capabilities: [
      "Per-company flexibility without forcing rigid global behavior.",
      "Protects against silent manipulation of AI-read amounts.",
      "Enforced server-side alongside personal spend limit checks.",
    ],
    controlsParagraphs: [
      "When strict mode is enabled, any hand modification to AI-read fields forces manual Approver review even for low amounts.",
    ],
    walkthroughSteps: [
      { step: "Open Company Settings", detail: "Org Admin navigates to /settings." },
      { step: "Set Edit Policy", detail: "Choose whether edited AI values allow auto-approval." },
      { step: "Submit Edited Bill", detail: "Maker adjusts an extracted field." },
      { step: "Route by Rule", detail: "Server routes to Approver or Finance per setting." },
    ],
    faqs: [
      {
        question: "Does every company have to use the same manual-edit rule?",
        answer: "No. Each company decides independently whether manually edited AI values still qualify for auto-approval.",
      },
    ],
    relatedSlugs: ["/platform/company-settings-panel", "/capture/ai-invoice-reading", "/approvals/auto-approval-within-limits"],
    visualKind: "approval",
  },
  {
    slug: "/approvals/org-admin-approval-toggle",
    title: "Org Admin Approval Toggle",
    eyebrow: "Executive Governance",
    h1: "Require Approval for Every Org Admin Expense, Regardless of Amount",
    lead: "Super Admins can toggle per company whether every expense submitted by an Org Admin must route to approval.",
    targetAudience: "Super Admins and group auditors",
    searchIntent: "Require approval for org admin expenses in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6, 11",
    keyFacts: [
      { label: "Configured By", value: "Super Admin" },
      { label: "Scope", value: "Per Company" },
      { label: "Effect", value: "All Org Admin Bills" },
    ],
    overviewParagraphs: [
      "In regulated or investor-backed companies, even local Org Admins should not bypass peer review on their own submissions. Super Admins can select specific companies in the console (with search and select-all) where every Org Admin expense requires approval whatever the amount.",
    ],
    capabilitiesTitle: "Policy Highlights",
    capabilities: [
      "Managed centrally by Super Admin with search and select-all tools.",
      "Overrides amount-based auto-approval for Org Admin submissions.",
      "Enforced server-side on every submission.",
    ],
    controlsParagraphs: [
      "Ensures clean governance even for the highest-privileged role inside a subsidiary.",
    ],
    walkthroughSteps: [
      { step: "Open Super Admin", detail: "Navigate to Approval Policy per company." },
      { step: "Select Entities", detail: "Pick companies via search or select-all." },
      { step: "Enable Rule", detail: "Require approval on all Org Admin submissions." },
      { step: "Enforce", detail: "Org Admin bills route to approval regardless of amount." },
    ],
    faqs: [
      {
        question: "Who sets the Org Admin approval policy?",
        answer: "The Super Admin configures this per company inside the Platform Administration console.",
      },
    ],
    relatedSlugs: ["/roles/org-admin-role", "/roles/super-admin-role", "/approvals/no-self-approval-rule"],
    visualKind: "security",
  },
  {
    slug: "/approvals/no-self-approval-rule",
    title: "No Self-Approval Rule",
    eyebrow: "Server-Enforced Rule",
    h1: "Zero Self-Approval, Enforced in the Database",
    lead: "Approvers cannot approve their own expense submissions; another Approver or an Org Admin must review and sign off.",
    targetAudience: "Auditors, controllers, and Approvers",
    searchIntent: "How Finzola blocks self-approval of expenses",
    sourceRef: "Finzola Product Overview PDF pp. 5-6, 13",
    keyFacts: [
      { label: "Rule", value: "Submitter != Approver" },
      { label: "Enforcement", value: "Server & Database" },
      { label: "Bypass Risk", value: "None" },
    ],
    overviewParagraphs: [
      "Maker-checker separation breaks down if an Approver can simply approve their own invoice. Finzola blocks self-approval both on the submission screen and inside server/database checks.",
    ],
    capabilitiesTitle: "Multi-Layer Enforcement",
    capabilities: [
      "Maker dropdown excludes the submitter from approver options.",
      "Approval mutation checks submitter ID != approver ID on the server.",
      "Requires another authorized Approver or Org Admin to decide.",
    ],
    controlsParagraphs: [
      "Even direct backend requests outside the UI are blocked by database business rules.",
    ],
    walkthroughSteps: [
      { step: "Approver Submits", detail: "User with Approver role submits an expense." },
      { step: "Pick Peer Approver", detail: "Select a different Approver or Org Admin." },
      { step: "Server Check", detail: "Database confirms approver != submitter." },
      { step: "Audit Logged", detail: "Distinct user IDs stored in approval history." },
    ],
    faqs: [
      {
        question: "Is self-approval only hidden in the UI?",
        answer: "No. Finzola enforces self-approval prevention on the server and database, as well as on screen.",
      },
    ],
    relatedSlugs: ["/trust-and-security/server-side-business-rules", "/capture/picking-an-approver-never-yourself", "/approvals/org-admin-approval-toggle"],
    visualKind: "security",
  },
  {
    slug: "/approvals/cross-company-super-admin-approvals",
    title: "Cross-Company Super Admin Approvals",
    eyebrow: "Route: /super-admin/approvals",
    h1: "Review Pending Expenses & Top-Ups Across Every Company in One Queue",
    lead: "Super Admins monitor and clear pending expenses and petty cash top-up requests from every onboarded entity from a single console.",
    targetAudience: "Super Admins",
    searchIntent: "Cross-company approval queue in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/approvals",
    keyFacts: [
      { label: "Route", value: "/super-admin/approvals" },
      { label: "Includes", value: "Expenses & Top-Ups" },
      { label: "Scope", value: "All Companies" },
    ],
    overviewParagraphs: [
      "Group treasurers and Super Admins shouldn't have to switch through ten workspaces just to approve petty cash top-ups or escalated bills. The cross-company queue brings them together.",
    ],
    capabilitiesTitle: "Cross-Company Queue Features",
    capabilities: [
      "Unified list of pending expenses across all registered entities.",
      "Centralized review of Petty Cash top-up requests with requested amount and reason.",
      "Direct visibility without losing underlying company isolation.",
    ],
    controlsParagraphs: [
      "Approvals logged from the Super Admin console record full accountability in platform activity logs.",
    ],
    walkthroughSteps: [
      { step: "Open Console Queue", detail: "Navigate to /super-admin/approvals." },
      { step: "Inspect Requests", detail: "Review pending entity expenses and top-up justifications." },
      { step: "Approve or Decline", detail: "Action items across companies quickly." },
      { step: "Replenish Pools", detail: "Approved top-ups immediately restore entity petty cash." },
    ],
    faqs: [
      {
        question: "Where are Petty Cash top-up requests reviewed?",
        answer: "Petty cash top-up requests raised by Finance or Approvers are reviewed by the Super Admin in the cross-company approvals queue.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/payments/petty-cash-top-up-requests", "/roles/super-admin-role"],
    visualKind: "workspace",
  },
  {
    slug: "/approvals/adding-new-vendors-during-approval",
    title: "Adding New Vendors During Approval",
    eyebrow: "Organic Vendor Growth",
    h1: "Create a New Vendor Record Right From the Invoice During Approval",
    lead: "When an invoice comes from a first-time supplier, Approvers can add that vendor directly during approval so the master grows from real spend.",
    targetAudience: "Approvers and Finance teams",
    searchIntent: "Create vendor from invoice during approval in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Timing", value: "During Approval" },
      { label: "Source", value: "Real Invoice" },
      { label: "Regions", value: "India & UAE" },
    ],
    overviewParagraphs: [
      "Makers shouldn't be blocked waiting days for someone to pre-create a supplier in the master list, yet Finance still needs structured vendor records. Finzola lets Approvers convert an invoice's supplier into a vendor record right during review.",
    ],
    capabilitiesTitle: "Benefits of Approval-Time Creation",
    capabilities: [
      "Eliminates pre-onboarding friction for legitimate new suppliers.",
      "Captures GSTIN (auto-fetch in India) or UAE TRN/IBAN cleanly.",
      "Keeps vendor spending totals accurate from the vendor's very first bill.",
    ],
    controlsParagraphs: [
      "Created vendors belong strictly to the active company's vendor master.",
    ],
    walkthroughSteps: [
      { step: "Review New Supplier Bill", detail: "Open approval for first-time vendor invoice." },
      { step: "Create Vendor Record", detail: "Save supplier tax IDs and banking during review." },
      { step: "Link Expense", detail: "Associate bill with the new vendor master entry." },
      { step: "Approve to Finance", detail: "Finance pays using structured vendor bank details." },
    ],
    faqs: [
      {
        question: "Does Finzola let you populate Indian business details automatically when adding a vendor?",
        answer: "Yes. Entering a GST number fetches registered business details automatically.",
      },
    ],
    relatedSlugs: ["/vendors/creating-vendors-from-real-invoices", "/vendors/automatic-gstin-business-fetch", "/vendors"],
    visualKind: "vendor-in",
  },
  {
    slug: "/approvals/urgency-and-reminder-signals-in-approvals",
    title: "Urgency & Reminder Signals In Approvals",
    eyebrow: "Priority Triage",
    h1: "Spot Urgent Requests & Reminder Countdowns Before Deadlines Pass",
    lead: "Prioritize critical invoices clearly in approval views alongside scheduled reminder nudges.",
    targetAudience: "Approvers and Makers",
    searchIntent: "Urgent expense approvals and reminders in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Visibility", value: "Urgent Marker" },
      { label: "Nudges", value: "Countdown Timer" },
      { label: "Handoff", value: "Highlighted in Finance" },
    ],
    overviewParagraphs: [
      "Urgent bills carry priority markers and reminder countdowns so Approvers know which invoices cannot wait until Friday.",
    ],
    capabilitiesTitle: "Priority Features",
    capabilities: [
      "Clear urgency flags on time-critical invoices.",
      "Countdown indicator showing when the next reminder nudge fires.",
      "Carries urgency state through into Finance's awaiting-payment queue.",
    ],
    controlsParagraphs: [
      "Urgent approvals still pass every database spend limit, self-approval, and fund-balance check.",
    ],
    walkthroughSteps: [
      { step: "Maker Marks Urgent", detail: "Flag urgent invoice and set reminders." },
      { step: "Approver Spots Priority", detail: "Review urgent item ahead of routine bills." },
      { step: "Approve to Finance", detail: "Urgency carries forward to payout queue." },
      { step: "Settle On Time", detail: "Avoid overdue flags on Payment Calendar." },
    ],
    faqs: [
      {
        question: "Does urgency bypass approval rules?",
        answer: "No. Urgency highlights priority and triggers reminders, while all spend limits and rules remain enforced.",
      },
    ],
    relatedSlugs: ["/notifications/urgency-flags-and-countdown-reminders", "/capture/marking-expenses-urgent-and-setting-reminders", "/payments/urgent-expense-highlighting-in-queue"],
    visualKind: "digest",
  },
  {
    slug: "/approvals/rejection-notification-and-correction-loop",
    title: "Rejection Notification & Correction Loop",
    eyebrow: "Feedback Loop",
    h1: "Close the Loop Automatically When an Expense Is Declined",
    lead: "Rejection reasons email straight to the Maker and notify the Org Admin, enabling fast fixes without manual follow-up.",
    targetAudience: "Makers, Approvers, and Org Admins",
    searchIntent: "Rejection email loop in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 6, 10",
    keyFacts: [
      { label: "Recipients", value: "Maker & Org Admin" },
      { label: "Payload", value: "Written Reason + Link" },
      { label: "Resubmit", value: "Duplicate Safe" },
    ],
    overviewParagraphs: [
      "Clear feedback turns rejections from friction into clean accounting. Finzola dispatches the written rejection reason straight to the Maker alongside a direct link.",
    ],
    capabilitiesTitle: "Loop Mechanics",
    capabilities: [
      "Requires explicit rejection reason before status changes.",
      "Notifies Maker and Org Admin per notification event matrix.",
      "Rejected bill excluded from duplicate invoice blocking on resubmission.",
    ],
    controlsParagraphs: [
      "Every rejection remains recorded in the expense's approval history.",
    ],
    walkthroughSteps: [
      { step: "Reject With Reason", detail: "Approver or Finance states what needs correction." },
      { step: "Email Dispatched", detail: "Maker receives reason in instant or 10-min digest." },
      { step: "Correct & Re-upload", detail: "Maker submits fixed invoice cleanly." },
      { step: "Approve Cleanly", detail: "Passes smoothly to payout." },
    ],
    faqs: [
      {
        question: "Who sees rejected expense notifications?",
        answer: "According to Finzola's event matrix, both the Maker and Org Admin are notified when an expense is rejected.",
      },
    ],
    relatedSlugs: ["/approvals/required-rejection-reasons", "/capture/resubmitting-rejected-expenses-cleanly", "/notifications/role-based-notification-event-matrix"],
    visualKind: "digest",
  },
  {
    slug: "/approvals/database-level-approval-verification",
    title: "Database-Level Approval Verification",
    eyebrow: "Integrity Guarantee",
    h1: "Approvals & Limits Verified Directly Inside the Database",
    lead: "Every approval change checks role rights, self-approval rules, auto-approval eligibility, and fund pool balances in the database.",
    targetAudience: "Security architects and auditors",
    searchIntent: "Database enforced approval checks in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 13",
    keyFacts: [
      { label: "Layer", value: "Database Engine" },
      { label: "Checks", value: "Role, Self, Pool" },
      { label: "Audit", value: "Immutable Log" },
    ],
    overviewParagraphs: [
      "Finzola never trusts browser state alone. Every approval mutation runs server and database checks before changing an expense's status.",
    ],
    capabilitiesTitle: "Verified Database Checks",
    capabilities: [
      "User holds Approver or Org Admin rights in that specific company.",
      "Approver is not the original Maker of the expense.",
      "Auto-approval rules match spend limit, pool balance, and edit settings.",
      "Vendor Payment pool has adequate available balance.",
    ],
    controlsParagraphs: [
      "Requests outside the UI (such as direct API probes) encounter the identical database checks.",
    ],
    walkthroughSteps: [
      { step: "Receive Approval Action", detail: "Approver clicks Approve." },
      { step: "Validate Identity & Role", detail: "DB verifies active company membership and role." },
      { step: "Validate Rules & Pool", detail: "DB checks self-approval and pool balance." },
      { step: "Commit & Log", detail: "Update status and append to history." },
    ],
    faqs: [
      {
        question: "What happens if two approvers simultaneously exceed the Vendor Payment pool?",
        answer: "Because fund balances are checked in the database, the approval that would breach available funds is blocked.",
      },
    ],
    relatedSlugs: ["/trust-and-security/server-side-business-rules", "/payments/database-fund-verification", "/approvals/no-self-approval-rule"],
    visualKind: "security",
  },
];

export const APPROVALS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("approvals", t)
);

