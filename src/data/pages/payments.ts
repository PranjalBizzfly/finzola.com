import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/payments",
    title: "Payments",
    eyebrow: "05 / Finance & Payments",
    h1: "Pay With Proof. Track Every Fund.",
    lead: "Turn approved expenses into a structured payment queue, record transaction references and receipts, and enforce Petty Cash and Vendor Payment limits in the database.",
    layoutVariant: "hub",
    targetAudience: "Finance teams, treasurers, and Org Admins",
    searchIntent: "Finzola finance payment queue and fund pools",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Queues", value: "Awaiting & Paid Tabs" },
      { label: "Fund Pools", value: "Petty Cash & Vendor" },
      { label: "Proof", value: "Receipt Attached" },
    ],
    overviewParagraphs: [
      "The Finance workspace bridges approval and accounting reconciliation. Finance users work an awaiting-payment queue, attach proof on every payout, track TDS deposits, and guard two distinct fund pools.",
      "Fund balances are re-verified by the database at the exact moment of payment, not only on screen.",
    ],
    capabilitiesTitle: "Finance & Payment Capabilities",
    capabilities: [
      "Awaiting payment and Paid tabs searchable by invoice, vendor, TDS amount, or section.",
      "Record transaction reference, payment date (back-dated allowed), and proof screenshot/receipt.",
      "Reject an approved expense with a reason before payout if invalid.",
      "Separate Petty Cash (monthly limit + top-ups) and Vendor Payments (company limit) pools.",
    ],
    controlsParagraphs: [
      "Every payment confirmation email carries transaction reference, payment date, invoice link, and proof, ready to forward directly to the vendor.",
    ],
    walkthroughSteps: [
      { step: "Work Queue", detail: "Review awaiting payments with urgent items highlighted." },
      { step: "Verify Pool & Vendor", detail: "Confirm balance, bank/UPI/IBAN, and vendor agreement." },
      { step: "Record & Attach Proof", detail: "Log transaction reference, date, and bank receipt." },
      { step: "Deposit TDS", detail: "Update TDS Payments tab with challan reference." },
    ],
    faqs: [
      {
        question: "What are Finzola's two fund pools?",
        answer: "Petty Cash (a monthly limit for small everyday spend with top-up requests) and Vendor Payments (a separate company limit for paying vendors).",
      },
    ],
    relatedSlugs: ["/payments/awaiting-payment-queue", "/payments/attaching-payment-proof", "/payments/petty-cash-monthly-pool", "/payments/vendor-payments-pool"],
    visualKind: "payment",
  },
  {
    slug: "/payments/awaiting-payment-queue",
    title: "Awaiting Payment Queue",
    eyebrow: "Finance Workflow",
    h1: "Clear Awaiting Payment Queue for Approved Expenses",
    lead: "See every approved or auto-approved bill ready to pay, separated cleanly from completed payouts.",
    targetAudience: "Finance team",
    searchIntent: "Finzola awaiting payment queue",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Tab", value: "Awaiting Payment" },
      { label: "Includes", value: "Approved & Auto-Approved" },
      { label: "Urgent", value: "Highlighted" },
    ],
    overviewParagraphs: [
      "Once an expense is approved (or auto-approved within limits), it lands in Finance's Awaiting Payment tab with payee details, net payable, TDS section, and invoice file ready.",
    ],
    capabilitiesTitle: "Queue Capabilities",
    capabilities: [
      "Shows only approved expenses not yet settled.",
      "Highlights urgent items requiring immediate action.",
      "Searchable by invoice number, vendor, TDS amount, or TDS section.",
    ],
    controlsParagraphs: [
      "Database checks verify remaining pool balance before allowing payment completion.",
    ],
    walkthroughSteps: [
      { step: "Open /finance", detail: "Select Awaiting Payment tab." },
      { step: "Prioritize Urgent", detail: "Handle highlighted urgent bills first." },
      { step: "Execute Bank/UPI Payout", detail: "Pay net payable to vendor account." },
      { step: "Mark Paid", detail: "Record reference, date, and upload proof." },
    ],
    faqs: [
      {
        question: "Where do expenses go after Finance marks them paid?",
        answer: "They move automatically into the Paid tab and trigger payment confirmation notifications.",
      },
    ],
    relatedSlugs: ["/payments/paid-expenses-archive", "/payments/search-by-invoice-vendor-or-tds", "/payments/urgent-expense-highlighting-in-queue"],
    visualKind: "payment",
  },
  {
    slug: "/payments/paid-expenses-archive",
    title: "Paid Expenses Archive",
    eyebrow: "Completed Ledger",
    h1: "Searchable Archive of Every Settled Expense & Proof",
    lead: "Inspect completed payouts alongside transaction references, payment dates, original invoices, and attached bank receipts.",
    targetAudience: "Finance, Org Admins, and auditors",
    searchIntent: "View paid expenses and payment proof in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Tab", value: "Paid" },
      { label: "Stored", value: "Ref, Date & Proof" },
      { label: "Reconciled", value: "Vendor & TDS" },
    ],
    overviewParagraphs: [
      "When vendors ask for payment confirmation or auditors inspect historical settlements, the Paid tab provides instant access to the reference number, date, and uploaded receipt.",
    ],
    capabilitiesTitle: "Archive Capabilities",
    capabilities: [
      "Filter settled bills by invoice, vendor, TDS amount, or section.",
      "Download original invoice and stored proof receipt side by side.",
      "Supports back-dated payment dates when logging prior bank transfers.",
    ],
    controlsParagraphs: [
      "Settled records roll cleanly into Finance Excel exports and vendor spend totals.",
    ],
    walkthroughSteps: [
      { step: "Switch to Paid Tab", detail: "Open Paid view inside /finance." },
      { step: "Search Record", detail: "Locate invoice or vendor payout." },
      { step: "Inspect Proof", detail: "View transaction reference and receipt." },
      { step: "Forward to Vendor", detail: "Share proof confirmation links if requested." },
    ],
    faqs: [
      {
        question: "Can Finance search historical paid invoices by TDS section?",
        answer: "Yes. Both Awaiting Payment and Paid tabs support searching by invoice, vendor, TDS amount, or TDS section.",
      },
    ],
    relatedSlugs: ["/payments/awaiting-payment-queue", "/payments/attaching-payment-proof", "/payments/payment-proof-emails-for-vendors"],
    visualKind: "payment",
  },
  {
    slug: "/payments/search-by-invoice-vendor-or-tds",
    title: "Search By Invoice, Vendor Or TDS",
    eyebrow: "Queue Filtering",
    h1: "Search Payments by Invoice, Vendor, TDS Amount or Section",
    lead: "Locate exact payables fast during bank runs or monthly tax reconciliations across both Awaiting Payment and Paid tabs.",
    targetAudience: "Finance and AP specialists",
    searchIntent: "Search payment queue by TDS section or vendor in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Search Fields", value: "Invoice, Vendor, TDS" },
      { label: "Tabs", value: "Awaiting & Paid" },
      { label: "Speed", value: "Instant Filter" },
    ],
    overviewParagraphs: [
      "Finance teams often group bank batches by vendor or verify all Section 194C/194J items before filing TDS. Finzola indexes invoice numbers, vendor names, TDS amounts, and section codes directly in the payment queue.",
    ],
    capabilitiesTitle: "Searchable Dimensions",
    capabilities: [
      "Invoice number lookup (e.g., NL/24-25/0418).",
      "Vendor name filtering across active suppliers.",
      "TDS section (e.g., 194C) or exact TDS amount search.",
    ],
    controlsParagraphs: [
      "Search runs strictly inside the active company context.",
    ],
    walkthroughSteps: [
      { step: "Open /finance", detail: "Pick Awaiting Payment or Paid." },
      { step: "Type Search Term", detail: "Enter vendor, invoice no., or 194C." },
      { step: "Review Matches", detail: "Inspect filtered payables." },
      { step: "Settle or Export", detail: "Process payout or pull Finance Excel export." },
    ],
    faqs: [
      {
        question: "Can I search by TDS amount directly?",
        answer: "Yes. Finzola supports searching the payment queue by invoice, vendor, TDS amount, or TDS section.",
      },
    ],
    relatedSlugs: ["/payments/awaiting-payment-queue", "/platform/tds-payments-tab", "/insights/finance-excel-export"],
    visualKind: "tds",
  },
  {
    slug: "/payments/recording-transaction-references",
    title: "Recording Transaction References",
    eyebrow: "Payment Traceability",
    h1: "Bind Every Settled Expense to Its Bank or UPI Reference",
    lead: "Capture UTR, NEFT/RTGS, IBAN transfer, or UPI transaction references on every paid expense for effortless bank reconciliation.",
    targetAudience: "Finance teams and auditors",
    searchIntent: "Record payment transaction reference in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 10",
    keyFacts: [
      { label: "Captured", value: "Transaction Reference" },
      { label: "Shared In", value: "Vendor Proof Emails" },
      { label: "Reconciles", value: "Bank Statements" },
    ],
    overviewParagraphs: [
      "A 'Paid' status means little to an auditor without a bank reference. Finzola records the transaction reference alongside payment date and receipt proof on every payout.",
    ],
    capabilitiesTitle: "Reference Benefits",
    capabilities: [
      "Links internal expense IDs directly to bank statement UTR/SWIFT refs.",
      "Included automatically in payment confirmation emails for vendors.",
      "Exportable inside Finance Excel packs.",
    ],
    controlsParagraphs: [
      "Transaction references stay visible on the expense detail record for Approvers and Org Admins.",
    ],
    walkthroughSteps: [
      { step: "Pay via Bank/UPI", detail: "Execute transfer outside Finzola." },
      { step: "Copy Reference", detail: "Grab UTR, IBAN ref, or UPI transaction ID." },
      { step: "Enter in Queue", detail: "Paste transaction reference when marking paid." },
      { step: "Confirm Email", detail: "Reference reaches vendor confirmation pack." },
    ],
    faqs: [
      {
        question: "Do vendors or Makers see the transaction reference after payment?",
        answer: "Yes. Payment confirmation emails include the transaction reference, payment date, and links to the invoice and proof.",
      },
    ],
    relatedSlugs: ["/payments/payment-date-and-back-dated-payments", "/payments/attaching-payment-proof", "/payments/payment-proof-emails-for-vendors"],
    visualKind: "payment",
  },
  {
    slug: "/payments/payment-date-and-back-dated-payments",
    title: "Payment Date & Back-Dated Payments",
    eyebrow: "Accurate Ledger Dates",
    h1: "Record Actual Bank Value Dates, Back-Dated Payments Allowed",
    lead: "Log payments made earlier in the week or month accurately so ledger settlement dates match bank statements.",
    targetAudience: "Finance and accounting teams",
    searchIntent: "Back-dated payment recording in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Rule", value: "Back-Dated Allowed" },
      { label: "Purpose", value: "Match Bank Statement" },
      { label: "Audit", value: "Timestamped Action" },
    ],
    overviewParagraphs: [
      "Treasury teams often settle urgent vendor bills through online banking on Friday afternoon and update the expense log on Monday morning. Finzola explicitly allows recording back-dated payment dates.",
    ],
    capabilitiesTitle: "Back-Dating Benefits",
    capabilities: [
      "Aligns recorded payment date with true bank debit date.",
      "Keeps monthly cutoff reporting accurate.",
      "Retains actual system timestamp of when Finance logged the entry.",
    ],
    controlsParagraphs: [
      "Fund pool checks and proof upload requirements still apply identically on back-dated settlements.",
    ],
    walkthroughSteps: [
      { step: "Open Pending Payout", detail: "Select approved expense in /finance." },
      { step: "Set Payment Date", detail: "Pick actual historical bank transfer date." },
      { step: "Add Ref & Proof", detail: "Enter UTR/ref and attach bank receipt." },
      { step: "Save", detail: "Reconciliation aligns cleanly with bank statement." },
    ],
    faqs: [
      {
        question: "Does Finzola allow back-dating a payment date?",
        answer: "Yes. Finance can record the exact payment date with back-dated payments explicitly allowed.",
      },
    ],
    relatedSlugs: ["/payments/recording-transaction-references", "/payments/end-of-period-payment-and-tds-reconciliation"],
    visualKind: "payment",
  },
  {
    slug: "/payments/attaching-payment-proof",
    title: "Attaching Payment Proof",
    eyebrow: "Audit Evidence",
    h1: "Store Bank Receipts & UPI Screenshots Directly With Every Expense",
    lead: "Attach a screenshot or bank transfer receipt when marking an expense paid so proof is never lost in chat threads.",
    targetAudience: "Finance, auditors, and vendors",
    searchIntent: "Attach payment proof receipt in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 7, 10",
    keyFacts: [
      { label: "Formats", value: "Receipt / Screenshot" },
      { label: "Storage", value: "Attached to Expense" },
      { label: "Sharing", value: "Vendor Email Ready" },
    ],
    overviewParagraphs: [
      "Every payment in Finzola carries its proof right beside the original vendor invoice, creating a closed-loop audit folder for every single transaction.",
    ],
    capabilitiesTitle: "Proof Attachment Highlights",
    capabilities: [
      "Upload bank confirmation PDFs or UPI payment screenshots.",
      "Stored permanently alongside invoice PDF and approval trail.",
      "Direct proof links included in payment confirmation emails.",
    ],
    controlsParagraphs: [
      "Files persist in configured cloud storage scoped securely to the owning company.",
    ],
    walkthroughSteps: [
      { step: "Execute Payment", detail: "Download bank advice or screenshot." },
      { step: "Upload Proof", detail: "Attach receipt inside /finance payment modal." },
      { step: "Confirm Payout", detail: "Save transaction reference, date, and proof." },
      { step: "Forward Anytime", detail: "Use links in confirmation email to share with vendor." },
    ],
    faqs: [
      {
        question: "Can we forward payment proof to a vendor easily?",
        answer: "Yes. Payment confirmation emails include the transaction reference, payment date, and links to both the invoice and proof, ready to forward.",
      },
    ],
    relatedSlugs: ["/payments/payment-proof-emails-for-vendors", "/platform/expense-detail-record", "/integrations/smtp-and-cloud-storage"],
    visualKind: "payment",
  },
  {
    slug: "/payments/rejecting-approved-expenses-before-payment",
    title: "Rejecting Approved Expenses Before Payment",
    eyebrow: "Second-Line Defense",
    h1: "Catch Invalid Bills Before Cash Leaves the Account",
    lead: "Even after an Approver signs off, Finance can reject an approved expense with a written reason before paying it.",
    targetAudience: "Finance teams",
    searchIntent: "Can Finance reject an approved expense in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Timing", value: "Before Payment" },
      { label: "Required", value: "Written Reason" },
      { label: "Result", value: "Frees Pool & Notifies" },
    ],
    overviewParagraphs: [
      "Approvers check business necessity, while Finance checks banking validity, GST/TRN accuracy, and TDS compliance. If Finance spots a wrong IFSC, expired tax ID, or incorrect TDS rate, they can reject before paying.",
    ],
    capabilitiesTitle: "Pre-Payment Rejection",
    capabilities: [
      "Protects against bank mismatches or tax errors missed during approval.",
      "Requires a written explanation routed back to the Maker.",
      "Leaves rejected invoice available for clean resubmission.",
    ],
    controlsParagraphs: [
      "Rejection actions log permanently in approval history and activity logs.",
    ],
    walkthroughSteps: [
      { step: "Spot Issue", detail: "Identify tax or bank discrepancy in /finance." },
      { step: "Click Reject", detail: "Decline prior to marking paid." },
      { step: "Explain Issue", detail: "Enter clear reason for correction." },
      { step: "Maker Resubmits", detail: "Maker receives alert and submits fixed bill." },
    ],
    faqs: [
      {
        question: "What happens if Finance discovers an auto-approved bill has a wrong GST or TDS rate?",
        answer: "Finance rejects the expense with the reason before payment so the Maker can correct and resubmit.",
      },
    ],
    relatedSlugs: ["/approvals/required-rejection-reasons", "/capture/resubmitting-rejected-expenses-cleanly", "/payments/awaiting-payment-queue"],
    visualKind: "payment",
  },
  {
    slug: "/payments/urgent-expense-highlighting-in-queue",
    title: "Urgent Expense Highlighting In Queue",
    eyebrow: "Priority Settlement",
    h1: "Highlight Time-Sensitive Payouts Inside the Finance Queue",
    lead: "Expenses marked urgent stand out visually in Awaiting Payment so treasury teams settle critical bills immediately.",
    targetAudience: "Finance teams and Makers",
    searchIntent: "Urgent payment queue highlighting in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 10",
    keyFacts: [
      { label: "Visual Cue", value: "Highlighted Row" },
      { label: "Reminders", value: "Countdown Nudges" },
      { label: "Compliance", value: "Same Pool Checks" },
    ],
    overviewParagraphs: [
      "Urgent operational expenses shouldn't get buried in alphabetical invoice lists. Finzola highlights urgent items prominently inside Finance's queue.",
    ],
    capabilitiesTitle: "Urgency Highlights",
    capabilities: [
      "Visual emphasis on urgent rows in /finance.",
      "Backed by reminder countdowns until actioned.",
      "Complements overdue indicators on the Payment Calendar.",
    ],
    controlsParagraphs: [
      "Highlighting prioritizes attention without relaxing fund pool or proof controls.",
    ],
    walkthroughSteps: [
      { step: "Flag at Entry", detail: "Maker marks urgent expense." },
      { step: "Approve", detail: "Approver routes to Finance." },
      { step: "Spot Highlight", detail: "Finance sees urgent highlight in queue." },
      { step: "Pay & Clear", detail: "Attach proof and clear urgency flag." },
    ],
    faqs: [
      {
        question: "Do reminder countdowns continue after an urgent expense is paid?",
        answer: "No. Once settled, the expense moves to Paid and sends confirmation notifications.",
      },
    ],
    relatedSlugs: ["/capture/marking-expenses-urgent-and-setting-reminders", "/notifications/urgency-flags-and-countdown-reminders", "/payments/awaiting-payment-queue"],
    visualKind: "digest",
  },
  {
    slug: "/payments/petty-cash-monthly-pool",
    title: "Petty Cash Monthly Pool",
    eyebrow: "Fund Pool 1",
    h1: "Control Small Everyday Spend With a Monthly Petty Cash Limit",
    lead: "Track small operational payments against a dedicated monthly limit with built-in top-up requests when balances run low.",
    targetAudience: "Finance, Approvers, and Org Admins",
    searchIntent: "Petty cash monthly limit management in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 7, 11",
    keyFacts: [
      { label: "Schedule", value: "Monthly Limit" },
      { label: "Default", value: "Super Admin Global" },
      { label: "Top-Ups", value: "Super Admin Reviewed" },
    ],
    overviewParagraphs: [
      "Petty cash handles day-to-day operational expenses separately from major vendor contracts. Finzola tracks every petty cash expense against a monthly company limit.",
      "New companies inherit a global default petty cash limit set by the Super Admin, or receive a tailored limit at setup.",
    ],
    capabilitiesTitle: "Petty Cash Controls",
    capabilities: [
      "Separate monthly balance separate from Vendor Payments.",
      "Coupled with per-user personal petty cash spend limits.",
      "Top-up request workflow when mid-month spend runs high.",
      "Re-verified by the database on every payment.",
    ],
    controlsParagraphs: [
      "Payments exceeding remaining petty cash balance are blocked until topped up or approved.",
    ],
    walkthroughSteps: [
      { step: "Set Monthly Limit", detail: "Configure default or custom monthly petty cash pool." },
      { step: "Tag Petty Cash", detail: "Makers select Petty cash pool at entry." },
      { step: "Monitor Burn", detail: "Watch live balance and use Finzola's Petty Cash Calculator." },
      { step: "Request Top-Up", detail: "Submit amount and reason if pool runs low." },
    ],
    faqs: [
      {
        question: "Who sets the default petty cash limit for new companies?",
        answer: "The Super Admin configures the global default petty cash limit in the Platform Administration console.",
      },
    ],
    relatedSlugs: ["/payments/petty-cash-top-up-requests", "/calculators/petty-cash-burn-calculator", "/payments/vendor-payments-pool"],
    visualKind: "payment",
  },
  {
    slug: "/payments/vendor-payments-pool",
    title: "Vendor Payments Pool",
    eyebrow: "Fund Pool 2",
    h1: "Protect Supplier Payouts With a Dedicated Company Pool Limit",
    lead: "Segregate major vendor settlements under a company-level Vendor Payments pool where over-limit approvals and payouts are blocked cleanly.",
    targetAudience: "Finance, Approvers, Org Admins, and Super Admins",
    searchIntent: "Vendor payments fund pool limit in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Pool Type", value: "Company Limit" },
      { label: "Blocked At", value: "Approval & Payment" },
      { label: "Feedback", value: "Shows Remaining Balance" },
    ],
    overviewParagraphs: [
      "Supplier invoices represent the largest share of corporate cash outflows. Finzola isolates vendor bills into a dedicated Vendor Payments pool separate from Petty Cash.",
    ],
    capabilitiesTitle: "Pool Enforcement",
    capabilities: [
      "Separate limit dedicated strictly to vendor payments.",
      "Blocks approvals and payments that exceed remaining available balance.",
      "Displays an informative message showing exact remaining balance.",
      "Re-checked at database level at the moment of payout.",
    ],
    controlsParagraphs: [
      "Combined with the Payment Calendar, Finance always sees both available pool headroom and upcoming approved payables.",
    ],
    walkthroughSteps: [
      { step: "Set Company Limit", detail: "Configure Vendor Payments pool during onboarding." },
      { step: "Route Vendor Bills", detail: "Expenses select Vendor payment pool." },
      { step: "Check on Approval & Pay", detail: "Database validates balance at both gates." },
      { step: "Plan Runway", detail: "Track headroom with the Vendor Pool Runway Calculator." },
    ],
    faqs: [
      {
        question: "What happens if someone tries to approve or pay a vendor bill above available pool funds?",
        answer: "Finzola blocks the approval or payment and displays a clear message showing what balance is available.",
      },
    ],
    relatedSlugs: ["/payments/database-fund-verification", "/calculators/vendor-pool-runway-calculator", "/payments/petty-cash-monthly-pool"],
    visualKind: "payment",
  },
  {
    slug: "/payments/database-fund-verification",
    title: "Database Fund Verification",
    eyebrow: "Zero Overdraft",
    h1: "Fund Balances Re-Checked by the Database at Payment Time",
    lead: "Even if two finance users click Pay at the same second, database-level checks ensure neither pool is ever overdrawn.",
    targetAudience: "Treasurers, controllers, and engineering teams",
    searchIntent: "Database fund balance verification in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 13",
    keyFacts: [
      { label: "Timing", value: "At Payment Moment" },
      { label: "Layer", value: "Database Engine" },
      { label: "Scope", value: "Both Fund Pools" },
    ],
    overviewParagraphs: [
      "Browser counters can go stale while tabs sit open. Finzola notes explicitly that fund balances are checked again by the database at the moment of payment, not only on screen.",
    ],
    capabilitiesTitle: "Why DB Verification Matters",
    capabilities: [
      "Eliminates race conditions during busy multi-user payout runs.",
      "Applies identically to web, mobile PWA, and external requests.",
      "Guarantees Petty Cash and Vendor Payment limits stay hard boundaries.",
    ],
    controlsParagraphs: [
      "Clear error messages inform the user of the exact available balance whenever a limit prevents execution.",
    ],
    walkthroughSteps: [
      { step: "Click Pay", detail: "Finance submits transaction ref and proof." },
      { step: "Database Lock & Check", detail: "DB queries current remaining pool balance." },
      { step: "Verify Sufficient", detail: "Confirm net payable fits available funds." },
      { step: "Commit Payout", detail: "Deduct pool and mark expense Paid." },
    ],
    faqs: [
      {
        question: "Are fund balances only checked on the frontend UI?",
        answer: "No. They are re-checked directly by the database at the moment of approval and payment.",
      },
    ],
    relatedSlugs: ["/trust-and-security/server-side-business-rules", "/payments/vendor-payments-pool", "/payments/pool-limit-block-messaging"],
    visualKind: "security",
  },
  {
    slug: "/payments/pool-limit-block-messaging",
    title: "Pool Limit Block Messaging",
    eyebrow: "Clear Feedback",
    h1: "Clear Messages Showing Exactly What Balance Remains",
    lead: "When an approval or payout would exceed a pool limit, Finzola blocks it and displays the exact remaining funds.",
    targetAudience: "Approvers, Finance, and Org Admins",
    searchIntent: "Over-limit fund balance error message in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Behavior", value: "Hard Block + Balance" },
      { label: "Triggers", value: "Approval & Payment" },
      { label: "Next Step", value: "Request Top-Up" },
    ],
    overviewParagraphs: [
      "Cryptic 'action failed' errors slow down finance teams. Whenever Petty Cash or Vendor Payments lacks funds for an approval or payout, Finzola shows what balance is actually available.",
    ],
    capabilitiesTitle: "Operational Clarity",
    capabilities: [
      "Prevents silent partial deductions.",
      "Shows exact remaining balance so Finance knows how much top-up to request.",
      "Guides users smoothly into Petty Cash top-up requests or Super Admin limit updates.",
    ],
    controlsParagraphs: [
      "Balances never dip negative across either pool.",
    ],
    walkthroughSteps: [
      { step: "Attempt Over-Limit Action", detail: "Try approving/paying above pool balance." },
      { step: "Receive Clear Block", detail: "See exact available balance message." },
      { step: "Calculate Shortfall", detail: "Determine top-up or adjustment needed." },
      { step: "Raise Request", detail: "Submit Petty Cash top-up with amount & reason." },
    ],
    faqs: [
      {
        question: "Who can increase funds when a pool reaches its limit?",
        answer: "Super Admins review Petty Cash top-up requests and configure company fund limits.",
      },
    ],
    relatedSlugs: ["/payments/petty-cash-top-up-requests", "/payments/database-fund-verification"],
    visualKind: "payment",
  },
  {
    slug: "/payments/petty-cash-top-up-requests",
    title: "Petty Cash Top-Up Requests",
    eyebrow: "Replenishment Workflow",
    h1: "Request Petty Cash Top-Ups With Amount & Justification",
    lead: "When monthly petty cash runs low, Finance or an Approver submits a structured top-up request reviewed centrally by the Super Admin.",
    targetAudience: "Finance, Approvers, and Super Admins",
    searchIntent: "How petty cash top-up requests work in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 7, 11",
    keyFacts: [
      { label: "Raised By", value: "Finance or Approver" },
      { label: "Includes", value: "Amount & Reason" },
      { label: "Reviewed By", value: "Super Admin" },
    ],
    overviewParagraphs: [
      "Unexpected travel, branch repairs, or office events can exhaust a monthly petty cash pool early. Rather than overriding limits informally, Finzola provides an auditable top-up request flow.",
    ],
    capabilitiesTitle: "Top-Up Workflow",
    capabilities: [
      "Available directly to Finance and Approvers.",
      "Captures exact requested amount and written business reason.",
      "Appears in the Super Admin cross-company approvals queue.",
    ],
    controlsParagraphs: [
      "Every top-up request and Super Admin decision is preserved for financial governance.",
    ],
    walkthroughSteps: [
      { step: "Spot Low Balance", detail: "Monitor monthly petty cash use." },
      { step: "Raise Request", detail: "Enter top-up amount and justification." },
      { step: "Super Admin Review", detail: "Reviewed inside /super-admin/approvals." },
      { step: "Resume Payouts", detail: "Approved funds replenish the company pool." },
    ],
    faqs: [
      {
        question: "Can a Maker submit a petty cash top-up request?",
        answer: "Top-up requests are raised by Finance or an Approver and reviewed by the Super Admin.",
      },
    ],
    relatedSlugs: ["/payments/petty-cash-monthly-pool", "/approvals/cross-company-super-admin-approvals", "/calculators/petty-cash-burn-calculator"],
    visualKind: "payment",
  },
  {
    slug: "/payments/settling-one-off-custom-upi-payments",
    title: "Settling One-Off Custom UPI Payments",
    eyebrow: "India Instant Payouts",
    h1: "Pay Custom UPI Payees & Archive Screenshot Proof",
    lead: "Execute fast UPI payouts for ad-hoc vendors, attach the UPI confirmation screenshot, and close the expense cleanly.",
    targetAudience: "Indian Finance and Petty Cash teams",
    searchIntent: "UPI expense payments and proof in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 7-8",
    keyFacts: [
      { label: "Region", value: "India UPI" },
      { label: "Payee", value: "Vendor or Custom UPI" },
      { label: "Proof", value: "UPI Ref + Screenshot" },
    ],
    overviewParagraphs: [
      "Both registered Indian vendors (storing a UPI ID on their master record) and one-off custom payees can be settled easily via UPI.",
    ],
    capabilitiesTitle: "UPI Payment Tracking",
    capabilities: [
      "UPI ID shown directly to Finance on the awaiting-payment detail.",
      "Record UPI transaction reference and payment date.",
      "Attach mobile or desktop UPI screenshot right to the expense.",
    ],
    controlsParagraphs: [
      "Even small UPI petty cash payments respect duplicate invoice checks and fund limits.",
    ],
    walkthroughSteps: [
      { step: "Copy UPI ID", detail: "Read custom or vendor UPI ID from queue." },
      { step: "Pay via UPI App", detail: "Transfer net payable." },
      { step: "Upload Screenshot", detail: "Attach UPI confirmation & reference." },
      { step: "Close Record", detail: "Moves cleanly to Paid archive." },
    ],
    faqs: [
      {
        question: "Can registered vendors also store a UPI ID?",
        answer: "Yes. India GST-ready vendor records include a dedicated Payments UPI ID field alongside bank account and IFSC.",
      },
    ],
    relatedSlugs: ["/capture/custom-payees-with-upi", "/vendors/registered-vendor-upi-id-management", "/payments/attaching-payment-proof"],
    visualKind: "vendor-in",
  },
  {
    slug: "/payments/india-bank-transfers-account-and-ifsc",
    title: "India Bank Transfers (Account & IFSC)",
    eyebrow: "India Banking",
    h1: "Settle Indian Vendor Invoices Using Verified Account & IFSC Records",
    lead: "Pay registered Indian suppliers cleanly with account number, IFSC, bank, branch, and net-of-TDS amounts verified upfront.",
    targetAudience: "Indian Finance teams",
    searchIntent: "India vendor bank transfer tracking in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7-8",
    keyFacts: [
      { label: "Fields", value: "Acct, IFSC, Bank, Branch" },
      { label: "Tax", value: "Net After TDS" },
      { label: "Proof", value: "UTR & Advice" },
    ],
    overviewParagraphs: [
      "Every India GST-ready vendor record stores account number, IFSC, bank, and branch so Finance initiates transfers with zero copy-paste guesswork.",
    ],
    capabilitiesTitle: "India Settlement Flow",
    capabilities: [
      "Displays verified bank, branch, account number, and IFSC on vendor profile.",
      "Separates net payable for the bank transfer from TDS reserved for challan deposit.",
      "Records UTR / transaction reference and bank receipt proof.",
    ],
    controlsParagraphs: [
      "Vendor bank details live per company inside the Vendor Master alongside uploaded agreements.",
    ],
    walkthroughSteps: [
      { step: "Verify Net Payable", detail: "Check gross minus TDS deduction." },
      { step: "Confirm IFSC & Account", detail: "Pull details from vendor record." },
      { step: "Transfer & Log UTR", detail: "Execute bank transfer and record ref." },
      { step: "Attach Advice", detail: "Upload bank receipt and notify vendor." },
    ],
    faqs: [
      {
        question: "Where are Indian vendor bank details stored?",
        answer: "In the company's Vendor Master under Account number, IFSC, bank and branch, alongside UPI ID.",
      },
    ],
    relatedSlugs: ["/vendors/indian-bank-account-ifsc-and-branch-records", "/payments/recording-transaction-references", "/tax"],
    visualKind: "vendor-in",
  },
  {
    slug: "/payments/uae-iban-and-swift-bic-transfers",
    title: "UAE IBAN & SWIFT/BIC Transfers",
    eyebrow: "UAE Banking",
    h1: "Pay UAE & International Vendors With Verified IBAN & SWIFT/BIC",
    lead: "Support domestic UAE dirham transfers and cross-border vendor settlements using stored IBAN, SWIFT/BIC, and account holder details.",
    targetAudience: "UAE Finance and treasury teams",
    searchIntent: "UAE IBAN and SWIFT vendor payments in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Banking", value: "IBAN, SWIFT/BIC" },
      { label: "Account", value: "Account Holder Name" },
      { label: "Currency", value: "AED & Others" },
    ],
    overviewParagraphs: [
      "UAE corporate banking relies on exact IBANs, SWIFT/BIC codes, and beneficiary account holder names. Finzola builds all three natively into every UAE VAT-ready vendor record.",
    ],
    capabilitiesTitle: "UAE Settlement Highlights",
    capabilities: [
      "Dedicated IBAN, SWIFT/BIC, and account holder fields on UAE vendors.",
      "Supports AED and additional configured company currencies.",
      "Attaches wire confirmation advice directly to the paid expense.",
    ],
    controlsParagraphs: [
      "Vendor agreements and TRN identifiers remain visible whenever Finance reviews a UAE payment.",
    ],
    walkthroughSteps: [
      { step: "Review Approved UAE Bill", detail: "Inspect VAT invoice and TRN." },
      { step: "Check IBAN & SWIFT", detail: "Read verified beneficiary details from vendor master." },
      { step: "Execute Transfer", detail: "Wire AED or configured currency." },
      { step: "Attach Confirmation", detail: "Save bank ref, date, and SWIFT advice." },
    ],
    faqs: [
      {
        question: "Does Finzola support international SWIFT/BIC transfers for UAE companies?",
        answer: "Yes. UAE vendor records store IBAN, SWIFT/BIC, and account holder details for both local and international transfers.",
      },
    ],
    relatedSlugs: ["/vendors/uae-vat-ready-vendors", "/vendors/uae-iban-swift-bic-and-account-holder-records", "/tax/uae-vat-and-trn-compliance"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/payments/multi-currency-company-support",
    title: "Multi-Currency Company Support",
    eyebrow: "Cross-Border Operations",
    h1: "Run Companies in INR, AED & Additional Currencies Easily",
    lead: "Configure each company's base currency during onboarding while supporting AED and other currencies across vendor workflows.",
    targetAudience: "Multi-country groups and UAE entities",
    searchIntent: "Multi-currency support in Finzola Expense Manager",
    sourceRef: "Finzola Product Overview PDF pp. 8, 11; finzola.com/register",
    keyFacts: [
      { label: "India Default", value: "INR (₹)" },
      { label: "UAE Default", value: "AED" },
      { label: "Global Setup", value: "Selectable Base Currency" },
    ],
    overviewParagraphs: [
      "Organizations operating across India, the UAE, Singapore, the UK, or the US need each entity's ledger denominated in its proper reporting currency. Finzola assigns base currency per company at registration.",
    ],
    capabilitiesTitle: "Currency Capabilities",
    capabilities: [
      "Country-aware default currency mapping on registration.",
      "AED and additional currencies supported across UAE vendor workflows.",
      "Clear INR (₹) and AED formatting across approvals and exports.",
    ],
    controlsParagraphs: [
      "Keeping each company in its own isolated currency prevents accidental cross-currency totals on single-entity dashboards.",
    ],
    walkthroughSteps: [
      { step: "Select Country & Currency", detail: "Set base currency during entity setup." },
      { step: "Onboard Vendors", detail: "Configure AED or multi-currency vendor accounts." },
      { step: "Process Approvals", detail: "Review amounts in clear entity formatting." },
      { step: "Estimate Equivalents", detail: "Use Finzola's Currency Estimator for treasury planning." },
    ],
    faqs: [
      {
        question: "Can two companies under one Finzola login use different currencies?",
        answer: "Yes. Company A can operate in INR while Company B operates in AED under the same unified login.",
      },
    ],
    relatedSlugs: ["/about-us/india-and-uae-native-support", "/calculators/currency-reference-estimator", "/register-organization"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/payments/payment-proof-emails-for-vendors",
    title: "Payment Proof Emails For Vendors",
    eyebrow: "Vendor Communication",
    h1: "Vendor-Ready Payment Confirmations With Transaction Ref & Proof",
    lead: "Every paid expense generates a confirmation email carrying transaction reference, payment date, invoice link, and proof, ready to forward.",
    targetAudience: "Finance teams and external suppliers",
    searchIntent: "Send payment proof confirmation to vendors in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 10",
    keyFacts: [
      { label: "Includes", value: "Ref, Date, Invoice, Proof" },
      { label: "Format", value: "Forward-Ready Email" },
      { label: "Saves Time", value: "Zero Manual Assembly" },
    ],
    overviewParagraphs: [
      "Vendors regularly ask for UTR numbers or payment screenshots after payout. Instead of digging through folders and composing emails manually, Finance receives confirmation emails ready to forward straight to the supplier.",
    ],
    capabilitiesTitle: "Included Confirmation Details",
    capabilities: [
      "Exact transaction reference number.",
      "Recorded payment date.",
      "Direct links to both the original invoice and attached payment proof.",
    ],
    controlsParagraphs: [
      "Keeps vendor communications consistent and documented alongside Finzola's editable email template engine.",
    ],
    walkthroughSteps: [
      { step: "Mark Paid", detail: "Finance enters reference, date, and receipt." },
      { step: "Generate Confirmation", detail: "Finzola composes confirmation email." },
      { step: "Forward to Vendor", detail: "Share email containing invoice and proof links." },
      { step: "Eliminate Follow-Ups", detail: "Vendor has full remittance proof instantly." },
    ],
    faqs: [
      {
        question: "What links appear inside a payment confirmation email?",
        answer: "Both the original invoice link and the attached payment proof link appear alongside transaction reference and payment date.",
      },
    ],
    relatedSlugs: ["/payments/attaching-payment-proof", "/notifications/vendor-ready-payment-proof-emails", "/payments/recording-transaction-references"],
    visualKind: "digest",
  },
  {
    slug: "/payments/cross-company-payment-oversight",
    title: "Cross-Company Payment Oversight",
    eyebrow: "Group Treasury",
    h1: "Monitor Payouts, Fund Limits & Vendors Across All Entities",
    lead: "Group finance leaders use the Super Admin console and instant context switcher to oversee settlements across every subsidiary.",
    targetAudience: "Group CFOs and Super Admins",
    searchIntent: "Cross-company payment monitoring in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 11",
    keyFacts: [
      { label: "Switching", value: "1 Click Per Entity" },
      { label: "Console", value: "Cross-Company Queue" },
      { label: "Exports", value: "Whole-Company Excel" },
    ],
    overviewParagraphs: [
      "Whether a shared finance user works payouts across three entities or a Super Admin reviews platform-wide spend trends and top-up requests, Finzola balances centralized visibility with strict company separation.",
    ],
    capabilitiesTitle: "Oversight Tools",
    capabilities: [
      "Workspace switcher for shared Finance users working multiple queues.",
      "Super Admin cross-company approvals and petty-cash top-up queue.",
      "Platform-wide spend analytics and whole-company Excel exports.",
    ],
    controlsParagraphs: [
      "Each entity retains isolated rows, separate bank proofs, and independent fund pool balances.",
    ],
    walkthroughSteps: [
      { step: "Switch or Consolidate", detail: "Use switcher for payouts or Super Admin for oversight." },
      { step: "Approve Top-Ups", detail: "Keep branch petty cash pools funded." },
      { step: "Audit Proofs", detail: "Spot-check paid records across entities." },
      { step: "Export Whole Company", detail: "Generate full-company workbooks anytime." },
    ],
    faqs: [
      {
        question: "Can one Finance user pay expenses for multiple companies?",
        answer: "Yes. Assigned the Finance role in each entity, they use the workspace switcher or email deep links to work each company's queue.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/roles/one-login-many-companies", "/insights/whole-company-super-exports"],
    visualKind: "workspace",
  },
  {
    slug: "/payments/monthly-petty-cash-cycles-and-discipline",
    title: "Monthly Petty Cash Cycles & Discipline",
    eyebrow: "Recurring Controls",
    h1: "Maintain Monthly Petty Cash Discipline Across Branches",
    lead: "Pair monthly pool ceilings, per-person petty cash spend limits, and custom UPI/receipt capture to control small recurring spend.",
    targetAudience: "Branch controllers and Finance",
    searchIntent: "Monthly petty cash cycle controls in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4-5, 7",
    keyFacts: [
      { label: "Pool Limit", value: "Monthly Ceiling" },
      { label: "User Limit", value: "Personal Petty Limit" },
      { label: "Replenish", value: "Top-Up Requests" },
    ],
    overviewParagraphs: [
      "Small daily purchases add up quickly across offices and sites. Finzola combines personal petty cash auto-approval limits with a company-wide monthly ceiling so routine supplies move fast while totals stay capped.",
    ],
    capabilitiesTitle: "Monthly Cycle Benefits",
    capabilities: [
      "Global default petty cash limit for newly onboarded companies.",
      "Separate personal petty cash limit per staff member.",
      "Full receipt/scan capture even for small custom UPI payouts.",
    ],
    controlsParagraphs: [
      "Mid-month surges require an explicit top-up request with amount and reason reviewed by the Super Admin.",
    ],
    walkthroughSteps: [
      { step: "Set Monthly Pool", detail: "Configure company monthly petty cash limit." },
      { step: "Assign Staff Limits", detail: "Define personal auto-approval limits." },
      { step: "Track Burn Rate", detail: "Forecast run-rate mid-month." },
      { step: "Review Top-Ups", detail: "Approve justified top-ups centrally." },
    ],
    faqs: [
      {
        question: "Does Finzola force receipts on petty cash expenses?",
        answer: "Yes. Every expense submission starts on the invoice/receipt upload workflow.",
      },
    ],
    relatedSlugs: ["/payments/petty-cash-monthly-pool", "/calculators/petty-cash-burn-calculator", "/use-cases/retail-and-multi-branch-petty-cash"],
    visualKind: "payment",
  },
  {
    slug: "/payments/managing-urgent-and-custom-payee-settlements",
    title: "Managing Urgent & Custom Payee Settlements",
    eyebrow: "Exception Workflows",
    h1: "Handle Urgent One-Off Payouts Without Compromising Audit Trails",
    lead: "Combine urgency flags, reminder countdowns, custom UPI payees, and required payment proof for fast yet auditable ad-hoc settlements.",
    targetAudience: "Operations and Finance teams",
    searchIntent: "Handle urgent one-off payments in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 7, 10",
    keyFacts: [
      { label: "Priority", value: "Urgent Highlight" },
      { label: "Payee", value: "Custom UPI Supported" },
      { label: "Audit", value: "Proof + Log Preserved" },
    ],
    overviewParagraphs: [
      "When an urgent repair or courier needs immediate settlement, teams often resort to unlogged personal transfers. Finzola makes the compliant path fast enough to use instead.",
    ],
    capabilitiesTitle: "Fast Compliant Flow",
    capabilities: [
      "Upload bill and enter one-off payee UPI ID in seconds.",
      "Mark urgent with reminder countdown.",
      "Auto-approves if within personal limit & pool balance.",
      "Highlighted for Finance to pay and attach screenshot proof.",
    ],
    controlsParagraphs: [
      "Every step remains recorded with duplicate protection and pool verification.",
    ],
    walkthroughSteps: [
      { step: "Upload Receipt", detail: "Snap mobile photo via PWA." },
      { step: "Pick Custom UPI & Urgent", detail: "Enter UPI ID and flag urgent." },
      { step: "Fast-Track or Approve", detail: "Auto-approve if eligible or quick peer sign-off." },
      { step: "Pay & Proof", detail: "Finance pays via UPI and saves screenshot." },
    ],
    faqs: [
      {
        question: "Can custom UPI payments be tagged to Petty Cash?",
        answer: "Yes. Makers pick Petty Cash or Vendor Payments per expense.",
      },
    ],
    relatedSlugs: ["/payments/settling-one-off-custom-upi-payments", "/payments/urgent-expense-highlighting-in-queue", "/capture/custom-payees-with-upi"],
    visualKind: "capture",
  },
  {
    slug: "/payments/end-of-period-payment-and-tds-reconciliation",
    title: "End-Of-Period Payment & TDS Reconciliation",
    eyebrow: "Month-End Close",
    h1: "Close Every Month Faster With Proof, Calendar & TDS Exports",
    lead: "Match bank statements against transaction references, verify outstanding TDS challans, and export clean Finance Excel workbooks.",
    targetAudience: "Accountants, Finance, and external auditors",
    searchIntent: "Month end expense reconciliation in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 9",
    keyFacts: [
      { label: "Statements", value: "Ref + Back-Dated Date" },
      { label: "Tax", value: "Outstanding vs Deposited" },
      { label: "Pack", value: "Finance Excel + TDS Sheet" },
    ],
    overviewParagraphs: [
      "Month-end close turns painful when accountants chase missing receipts or separate GST from TDS manually. Finzola gathers transaction refs, proofs, unpaid calendar commitments, and TDS challans in one exportable system.",
    ],
    capabilitiesTitle: "Month-End Close Toolkit",
    capabilities: [
      "Paid tab lists every transaction reference, actual payment date, and proof receipt.",
      "Payment Calendar exposes overdue or unplanned approved liabilities.",
      "TDS tab cleanly separates deposited challans from outstanding tax due.",
      "Finance Excel export prints exact date ranges and includes a dedicated TDS sheet.",
    ],
    controlsParagraphs: [
      "Scheduled monthly reports (1st, 15th, last day, or custom date) automate recurring close packs to stakeholders.",
    ],
    walkthroughSteps: [
      { step: "Reconcile Paid Tab", detail: "Match bank refs and back-dated value dates." },
      { step: "Check Payment Calendar", detail: "Review unpaid approved accruals." },
      { step: "Deposit & Mark TDS", detail: "Record challan numbers in TDS tab." },
      { step: "Export Finance Pack", detail: "Download role-formatted Excel with TDS sheet." },
    ],
    faqs: [
      {
        question: "Do Finzola Excel exports print the selected date range on every sheet?",
        answer: "Yes. Every sheet prints the active date range clearly alongside a dedicated TDS sheet.",
      },
    ],
    relatedSlugs: ["/platform/tds-payments-tab", "/insights/finance-excel-export", "/platform/payment-calendar"],
    visualKind: "tds",
  },
  {
    slug: "/payments/tracking-vendor-payment-status-end-to-end",
    title: "Tracking Vendor Payment Status End-To-End",
    eyebrow: "Full Visibility",
    h1: "Real-Time Payment Visibility for Makers, Approvers & Vendors",
    lead: "Eliminate 'Has this invoice been paid yet?' messages with live statuses, payment notifications, and forwardable vendor proofs.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "Track vendor invoice payment status in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4, 7, 10",
    keyFacts: [
      { label: "Paid Alerts", value: "Maker, Approver, Admin" },
      { label: "Proof", value: "Ref & Receipt Links" },
      { label: "Ledger", value: "/expenses & /finance" },
    ],
    overviewParagraphs: [
      "Once Finance marks an expense paid, Finzola notifies the Maker, the original Approver, and the Org Admin automatically, while giving everyone access to the payment reference and receipt.",
    ],
    capabilitiesTitle: "Status Transparency",
    capabilities: [
      "Live status transitions from Submitted -> Approved -> Paid.",
      "Payment notifications reach Approver, Org Admin, and Maker.",
      "Forward-ready confirmation emails equip teams to answer vendor queries immediately.",
    ],
    controlsParagraphs: [
      "Role isolation ensures Makers only track their own submissions unless granted broader company rights.",
    ],
    walkthroughSteps: [
      { step: "Submit Expense", detail: "Maker watches status in /expenses." },
      { step: "Approval Complete", detail: "Moves to Finance awaiting queue." },
      { step: "Payment Settled", detail: "Finance attaches ref and proof." },
      { step: "Notifications Sent", detail: "Stakeholders receive proof-backed confirmation." },
    ],
    faqs: [
      {
        question: "Who gets notified when Finance marks an expense as Paid?",
        answer: "The Approver, Org Admin, and Maker all receive payment notifications.",
      },
    ],
    relatedSlugs: ["/notifications/role-based-notification-event-matrix", "/payments/payment-proof-emails-for-vendors", "/platform/expenses-ledger"],
    visualKind: "digest",
  },
  {
    slug: "/payments/connecting-vendor-payouts-to-government-tds-deposits",
    title: "Connecting Vendor Payouts To Government TDS Deposits",
    eyebrow: "Tax Settlement",
    h1: "Keep Vendor Payouts & Legal TDS Deposits Synchronized",
    lead: "Pay vendors net of TDS in the main queue while tracking every deducted rupee to its government challan inside the TDS Payments tab.",
    targetAudience: "Indian Finance and Tax teams",
    searchIntent: "Link vendor payments to TDS challan deposits in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Vendor Paid", value: "Net Payable" },
      { label: "Govt Tab", value: "TDS Payments" },
      { label: "Challan Fields", value: "Ref No. & Date" },
    ],
    overviewParagraphs: [
      "Paying a vendor is only part of an Indian bill settlement; the withheld tax must also reach the government on time. Finzola keeps both halves cleanly linked.",
    ],
    capabilitiesTitle: "Synchronized Tracking",
    capabilities: [
      "Net payable processed through Awaiting Payment queue.",
      "Withheld TDS automatically appears in the dedicated TDS Payments tab.",
      "Finance marks TDS deposited with challan/reference number and deposit date.",
    ],
    controlsParagraphs: [
      "Outstanding and deposited TDS stay clearly separated for quarterly filing preparation.",
    ],
    walkthroughSteps: [
      { step: "Pay Vendor Net", detail: "Settle net payable in Awaiting Payment tab." },
      { step: "Review TDS Tab", detail: "Open TDS Payments tab for accrued deductions." },
      { step: "Pay Challan", detail: "Remit tax to government portal." },
      { step: "Record Challan Ref", detail: "Enter challan number and deposit date." },
    ],
    faqs: [
      {
        question: "Are outstanding and deposited TDS separated in Finzola?",
        answer: "Yes. Outstanding and deposited TDS are always separated, ready for filing.",
      },
    ],
    relatedSlugs: ["/platform/tds-payments-tab", "/tax/tds-challan-and-deposits", "/calculators/tds-and-net-payable-calculator"],
    visualKind: "tds",
  },
];

export const PAYMENTS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("payments", t)
);
