import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/insights",
    title: "Insights",
    eyebrow: "07 / Insights & Reporting",
    h1: "Know Where the Money Goes, And What Is Due Next",
    lead: "From live role-shaped dashboards and the Payment Calendar to formatted Excel exports and scheduled email reports, zero manual compiling.",
    layoutVariant: "hub",
    targetAudience: "All roles, Finance leaders, and auditors",
    searchIntent: "Finzola dashboards, payment calendar, Excel exports, and scheduled reports",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Calendar", value: "Overdue & Unplanned" },
      { label: "Exports", value: "Role Excel + TDS Tab" },
      { label: "Schedules", value: "7 Email Schedules" },
    ],
    overviewParagraphs: [
      "Finance shouldn't spend Fridays stitching spreadsheets together. Finzola surfaces real-time category spend, vendor totals, staff pending queues, and upcoming approved payments automatically.",
      "When spreadsheets are needed, formatted Excel workbooks download on demand or arrive in stakeholder inboxes on seven flexible schedules.",
    ],
    capabilitiesTitle: "Insights & Reporting Suite",
    capabilities: [
      "Live role-shaped dashboard with custom date ranges and category breakdowns.",
      "Vendor spending totals, staff pending views, and Payment Calendar.",
      "Role-formatted Excel exports (My Expenses, Approver, Finance, Whole-Company) with TDS sheet.",
      "Recurring scheduled email reports and one-time custom section packs.",
    ],
    controlsParagraphs: [
      "Every report and export enforces company isolation and role scope automatically.",
    ],
    walkthroughSteps: [
      { step: "Inspect Dashboard", detail: "Filter recent expenses and categories by date range." },
      { step: "Check Payment Calendar", detail: "Spot overdue and unplanned approved invoices." },
      { step: "Export Excel", detail: "Download formatted sheets with date headers and TDS tab." },
      { step: "Automate Delivery", detail: "Schedule daily, weekly, or monthly inbox packs." },
    ],
    faqs: [
      {
        question: "What report schedules does Finzola support?",
        answer: "Every day, every week, every 2 weeks, and monthly on the 1st, 15th, last day, or any custom date, plus one-time custom reports.",
      },
    ],
    relatedSlugs: ["/insights/live-role-dashboard", "/insights/payment-calendar-overview", "/insights/role-formatted-excel-exports", "/insights/scheduled-email-reports"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/live-role-dashboard",
    title: "Live Role Dashboard",
    eyebrow: "Real-Time Overview",
    h1: "Dashboards Shaped Around What You Submitted, Approved, or Paid",
    lead: "Inspect recent expenses and spend by category for any date range without clutter from unrelated teams.",
    targetAudience: "Makers, Approvers, Finance, and Org Admins",
    searchIntent: "Live dashboard in Finzola Expense Manager",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Route", value: "/dashboard" },
      { label: "View", value: "Role-Shaped" },
      { label: "Filter", value: "Any Date Range" },
    ],
    overviewParagraphs: [
      "Each user sees metrics grounded in their own responsibilities: Makers track what they submitted, Approvers track what they approved, and Finance tracks what they paid.",
    ],
    capabilitiesTitle: "Dashboard Features",
    capabilities: [
      "Recent expenses feed scoped to active role.",
      "Spend by category breakdown across any chosen date window.",
      "Instant updates when expenses move through Submit -> Approve -> Pay.",
    ],
    controlsParagraphs: [
      "Switching companies updates dashboard figures instantly to the newly active entity.",
    ],
    walkthroughSteps: [
      { step: "Open /dashboard", detail: "Review role-scoped summary." },
      { step: "Pick Dates", detail: "Set custom start and end dates." },
      { step: "Review Categories", detail: "Check Supplies, Software, Travel, Marketing, etc." },
      { step: "Drill Down", detail: "Click recent items to inspect invoices." },
    ],
    faqs: [
      {
        question: "Can I filter dashboard spend to a custom quarter or fiscal range?",
        answer: "Yes. Recent expenses and spend by category adjust for any date range you select.",
      },
    ],
    relatedSlugs: ["/platform/role-shaped-dashboard", "/insights/custom-date-range-spend-filtering", "/insights/spend-by-category-breakdown"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/custom-date-range-spend-filtering",
    title: "Custom Date-Range Spend Filtering",
    eyebrow: "Flexible Periods",
    h1: "Slice Spend & Export Packs Across Any Custom Date Range",
    lead: "Inspect weekly runs, Indian fiscal quarters, or UAE VAT periods cleanly, with chosen dates printed on every Excel sheet.",
    targetAudience: "Finance and Org Admins",
    searchIntent: "Date range filtering on Finzola reports and dashboards",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Applies To", value: "Dashboard & Exports" },
      { label: "Excel Header", value: "Dates Printed on Sheet" },
      { label: "Precision", value: "Custom Start/End" },
    ],
    overviewParagraphs: [
      "Different regions and boards report on different calendars. Custom date-range filtering ensures dashboards and Excel downloads match your exact reporting cutoff.",
    ],
    capabilitiesTitle: "Date Filtering Benefits",
    capabilities: [
      "Adjust live dashboard category totals for any period.",
      "Print selected date range automatically on every exported Excel worksheet.",
      "Avoid manual row trimming in spreadsheets.",
    ],
    controlsParagraphs: [
      "Works harmoniously with back-dated payment dates logged by Finance.",
    ],
    walkthroughSteps: [
      { step: "Choose Start & End", detail: "Pick custom fiscal or monthly dates." },
      { step: "Preview Spend", detail: "Verify totals inside Insights." },
      { step: "Export Pack", detail: "Download Excel with dates printed on header." },
      { step: "Archive", detail: "Share clean period pack with auditors." },
    ],
    faqs: [
      {
        question: "Do exported Excel files show which date range was selected?",
        answer: "Yes. Finzola prints the exact date range on every sheet of the Excel export.",
      },
    ],
    relatedSlugs: ["/insights/live-role-dashboard", "/insights/role-formatted-excel-exports"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/spend-by-category-breakdown",
    title: "Spend By Category Breakdown",
    eyebrow: "Category Analytics",
    h1: "Track Where Funds Go Across All Nine Operational Categories",
    lead: "Compare spend across Supplies, Equipment, Events, Marketing, Furniture, Travel, Software, Miscellaneous, and Other.",
    targetAudience: "Leadership, Org Admins, and Finance",
    searchIntent: "Spend by category analytics in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 9, 11; finzola.com enums",
    keyFacts: [
      { label: "Categories", value: "9 Verified Buckets" },
      { label: "Company View", value: "Dashboard" },
      { label: "Group View", value: "Super Admin Analytics" },
    ],
    overviewParagraphs: [
      "Seeing total spend isn't enough when software renewals or travel surges drive costs up. Category breakdowns show exactly which operational buckets consume cash.",
    ],
    capabilitiesTitle: "Category Visibility",
    capabilities: [
      "Single-company category breakdown across custom date ranges.",
      "Platform-wide spend by category inside Super Admin Analytics.",
      "Supports budget planning via Finzola's Category Allocation Calculator.",
    ],
    controlsParagraphs: [
      "Consistent categories prevent ad-hoc mislabeling across teams.",
    ],
    walkthroughSteps: [
      { step: "Tag at Capture", detail: "Maker selects expense category." },
      { step: "View Dashboard", detail: "Inspect category shares for chosen dates." },
      { step: "Compare Entities", detail: "Inspect cross-company mix in Super Admin." },
      { step: "Adjust Limits", detail: "Rebalance pool allocations as needed." },
    ],
    faqs: [
      {
        question: "Are category breakdowns available across all companies together?",
        answer: "Yes. Super Admin Analytics displays spend by company and category across the whole platform.",
      },
    ],
    relatedSlugs: ["/capture/expense-categories-list", "/insights/cross-company-platform-analytics", "/calculators/category-spend-allocation-calculator"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/vendor-spending-totals",
    title: "Vendor Spending Totals",
    eyebrow: "Spending & Planning",
    h1: "Instant Spending Totals Per Vendor Without Pivot Tables",
    lead: "Identify top suppliers per company automatically using clean vendor records built from GSTIN and TRN masters.",
    targetAudience: "Procurement, Finance, and Org Admins",
    searchIntent: "Vendor spending totals report in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 8-9",
    keyFacts: [
      { label: "Route", value: "/expense-insights" },
      { label: "Driver", value: "Vendor Master" },
      { label: "Use", value: "Supplier Review" },
    ],
    overviewParagraphs: [
      "Knowing how much a company spends with each logistics, IT, or advisory vendor helps teams spot concentration risks and negotiate better annual terms.",
    ],
    capabilitiesTitle: "Vendor Spend Features",
    capabilities: [
      "Aggregates spend cleanly per registered vendor.",
      "Eliminates manual spreadsheet VLOOKUPs across duplicate spellings.",
      "Accessible inside Spending & Planning alongside staff pending and Payment Calendar.",
    ],
    controlsParagraphs: [
      "Totals obey company isolation so single-entity leaders see only their own suppliers.",
    ],
    walkthroughSteps: [
      { step: "Open Insights", detail: "Navigate to /expense-insights." },
      { step: "Inspect Vendor Totals", detail: "Review highest-spend suppliers." },
      { step: "Cross-Check Contracts", detail: "Compare totals against agreements on file." },
      { step: "Plan Renewals", detail: "Use data for vendor negotiations." },
    ],
    faqs: [
      {
        question: "How does Finzola keep vendor totals from splitting across typos?",
        answer: "By tying expenses to one vendor master per company (with GSTIN auto-fetch in India).",
      },
    ],
    relatedSlugs: ["/vendors/grouping-spend-accurately-by-vendor", "/platform/expense-insights-workspace", "/vendors"],
    visualKind: "vendor-in",
  },
  {
    slug: "/insights/staff-pending-requests-view",
    title: "Staff Pending Requests View",
    eyebrow: "Pipeline Bottlenecks",
    h1: "See Outstanding Requests Per Staff Member at a Glance",
    lead: "Spot which team members have pending approvals or awaiting settlements so month-end accruals never hide open expenses.",
    targetAudience: "Org Admins and Finance",
    searchIntent: "View pending expenses per staff member in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Location", value: "Spending & Planning" },
      { label: "Focus", value: "Outstanding Per Person" },
      { label: "Benefit", value: "Clear Bottlenecks" },
    ],
    overviewParagraphs: [
      "Open requests sitting unapproved or unpaid distort cash forecasts. Staff Pending shows outstanding expenses grouped by person so Ops and Finance resolve delays quickly.",
    ],
    capabilitiesTitle: "Pipeline Clarity",
    capabilities: [
      "Highlights pending volume per submitter.",
      "Complements urgency reminders and countdown nudges.",
      "Helps Org Admins step in when an Approver is unavailable.",
    ],
    controlsParagraphs: [
      "Visible to authorized company reviewers without exposing cross-company records.",
    ],
    walkthroughSteps: [
      { step: "Open Insights", detail: "Check Staff Pending section." },
      { step: "Spot Delays", detail: "See who has unactioned requests." },
      { step: "Trigger Nudge / Review", detail: "Follow up or reassign via Org Admin." },
      { step: "Close Pipeline", detail: "Clear backlog before close." },
    ],
    faqs: [
      {
        question: "Who can view Staff Pending across the company?",
        answer: "Org Admins see every expense across the company alongside Spending & Planning views.",
      },
    ],
    relatedSlugs: ["/platform/expense-insights-workspace", "/approvals/approver-vs-org-admin-queue-scope"],
    visualKind: "workspace",
  },
  {
    slug: "/insights/payment-calendar-overview",
    title: "Payment Calendar Overview",
    eyebrow: "Cashflow Planning",
    h1: "Plan Outflows With the Approved Unpaid Payment Calendar",
    lead: "Lay out every approved, unpaid expense by planned payment date, automatically flagging overdue and unplanned bills.",
    targetAudience: "Finance, Treasury, and Org Admins",
    searchIntent: "How Finzola Payment Calendar works",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Scope", value: "Approved & Unpaid" },
      { label: "Flags", value: "Overdue & Unplanned" },
      { label: "Benefit", value: "Zero Missed Dues" },
    ],
    overviewParagraphs: [
      "Approved liabilities directly affect cash runway and Vendor Pool headroom. Finzola's Payment Calendar turns waiting approvals into a visual payout schedule.",
    ],
    capabilitiesTitle: "Calendar Capabilities",
    capabilities: [
      "Plots approved unpaid items strictly by planned date.",
      "Flags invoices whose planned date has passed as overdue.",
      "Flags approved invoices without a planned date as unplanned.",
    ],
    controlsParagraphs: [
      "Paid items clear off the unpaid calendar automatically once Finance logs reference and proof.",
    ],
    walkthroughSteps: [
      { step: "Open Payment Calendar", detail: "Access via Spending & Planning in Insights." },
      { step: "Review Upcoming Dates", detail: "Plan weekly bank runs around due clusters." },
      { step: "Assign Unplanned", detail: "Give unplanned bills clear target dates." },
      { step: "Resolve Overdue", detail: "Prioritize overdue vendor payables." },
    ],
    faqs: [
      {
        question: "What do the Overdue and Unplanned flags mean on the Payment Calendar?",
        answer: "Overdue flags approved unpaid expenses whose planned date has passed; Unplanned flags approved unpaid expenses that do not yet have a planned date.",
      },
    ],
    relatedSlugs: ["/insights/flagging-overdue-and-unplanned-expenses", "/platform/payment-calendar", "/calculators/vendor-pool-runway-calculator"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/flagging-overdue-and-unplanned-expenses",
    title: "Flagging Overdue & Unplanned Expenses",
    eyebrow: "Cash Discipline",
    h1: "Catch Overdue Vendor Bills & Unscheduled Approvals Early",
    lead: "Prevent late fees and forgotten payables with automatic Payment Calendar warnings for past-due and undated approved expenses.",
    targetAudience: "Finance and treasury teams",
    searchIntent: "Overdue and unplanned flags in Finzola Payment Calendar",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Overdue", value: "Past Planned Date" },
      { label: "Unplanned", value: "Missing Planned Date" },
      { label: "Action", value: "Schedule or Settle" },
    ],
    overviewParagraphs: [
      "An approved expense without a planned date easily falls through the cracks during busy weeks. Surfacing both overdue and unplanned statuses forces clear payout accountability.",
    ],
    capabilitiesTitle: "Why Both Flags Matter",
    capabilities: [
      "Overdue flag protects supplier relationships and SLA commitments.",
      "Unplanned flag eliminates hidden 'limbo' payables.",
      "Works alongside urgency highlights in /finance.",
    ],
    controlsParagraphs: [
      "Pair with Finzola's Invoice Age & Overdue Calculator to check aging policy windows.",
    ],
    walkthroughSteps: [
      { step: "Filter Unplanned", detail: "Review undated approved items." },
      { step: "Set Planned Dates", detail: "Assign next bank run date." },
      { step: "Clear Overdue", detail: "Execute transfers and upload proof." },
      { step: "Verify Zero Overdue", detail: "Keep supplier accounts current." },
    ],
    faqs: [
      {
        question: "Do urgent items also highlight inside the Finance queue?",
        answer: "Yes. Urgent expenses highlight directly inside /finance while the Payment Calendar flags overdue and unplanned bills.",
      },
    ],
    relatedSlugs: ["/insights/payment-calendar-overview", "/calculators/invoice-age-and-overdue-calculator", "/payments/urgent-expense-highlighting-in-queue"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/role-formatted-excel-exports",
    title: "Role-Formatted Excel Exports",
    eyebrow: "Spreadsheet Reporting",
    h1: "Clean, Formatted Excel Exports Built for Each Role",
    lead: "Download My Expenses, Approver, Finance, or Whole-Company Excel workbooks with date ranges printed on every sheet and a TDS tab.",
    targetAudience: "All roles, Finance, and external auditors",
    searchIntent: "Finzola role formatted Excel export features",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Formats", value: "My, Approver, Finance, Full" },
      { label: "Headers", value: "Date Range Printed" },
      { label: "Tax Tab", value: "Dedicated TDS Sheet" },
    ],
    overviewParagraphs: [
      "Raw CSV dumps require 30 minutes of formatting before anyone can read them. Finzola builds pre-formatted Excel workbooks tailored to each role.",
    ],
    capabilitiesTitle: "Export Architecture",
    capabilities: [
      "My Expenses export for Makers.",
      "Approver export summarizing reviewed decisions.",
      "Finance export covering settlements, references, and tax.",
      "Super Admin whole-company export + dedicated TDS worksheet.",
    ],
    controlsParagraphs: [
      "Every worksheet prints the selected date range explicitly to avoid ambiguity during audits.",
    ],
    walkthroughSteps: [
      { step: "Open /export", detail: "Select date range." },
      { step: "Choose Export", detail: "Generate role-appropriate .xlsx file." },
      { step: "Inspect Sheets", detail: "Verify expense details and TDS sheet." },
      { step: "Share Cleanly", detail: "Forward straight to accounting or audit." },
    ],
    faqs: [
      {
        question: "Which roles have tailored Excel export formats?",
        answer: "Finzola provides My Expenses, Approver, and Finance exports, plus whole-company Excel exports for Super Admins.",
      },
    ],
    relatedSlugs: ["/insights/my-expenses-excel-export", "/insights/approver-excel-export", "/insights/finance-excel-export", "/insights/dedicated-tds-excel-worksheet"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/my-expenses-excel-export",
    title: "My Expenses Excel Export",
    eyebrow: "Maker Exports",
    h1: "Export Your Submitted Expenses & Statuses to Excel",
    lead: "Download a formatted personal submission workbook with date ranges printed cleanly on every sheet.",
    targetAudience: "Makers and department coordinators",
    searchIntent: "Export my submitted expenses from Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Scope", value: "Own Submissions" },
      { label: "Format", value: "Formatted .xlsx" },
      { label: "Headers", value: "Date Range Included" },
    ],
    overviewParagraphs: [
      "Project managers and branch leads often summarize monthly branch costs for internal tracking. The My Expenses export delivers a ready-to-share workbook instantly.",
    ],
    capabilitiesTitle: "Included Data",
    capabilities: [
      "All expenses submitted by the signed-in user within the date range.",
      "Current approval and payment statuses.",
      "Printed date range header on every worksheet.",
    ],
    controlsParagraphs: [
      "Respects strict role scoping, never exposing other staff submissions.",
    ],
    walkthroughSteps: [
      { step: "Select Company", detail: "Confirm active company context." },
      { step: "Open /export", detail: "Pick target start and end dates." },
      { step: "Download Workbook", detail: "Export My Expenses Excel file." },
      { step: "Review Summary", detail: "Share formatted sheet with team lead." },
    ],
    faqs: [
      {
        question: "Does My Expenses export work across multiple companies?",
        answer: "Switch to any company in your workspace switcher and export its My Expenses workbook cleanly.",
      },
    ],
    relatedSlugs: ["/roles/maker-role", "/insights/role-formatted-excel-exports"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/approver-excel-export",
    title: "Approver Excel Export",
    eyebrow: "Reviewer Exports",
    h1: "Export Approved & Reviewed Expenses With Full Context",
    lead: "Generate formatted spreadsheets covering expenses you reviewed, complete with TDS breakdowns and printed date headers.",
    targetAudience: "Approvers and department heads",
    searchIntent: "Approver Excel export in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Scope", value: "Reviewed Expenses" },
      { label: "Includes", value: "TDS Sheet" },
      { label: "Role", value: "Approver" },
    ],
    overviewParagraphs: [
      "Department directors accountable for project budgets can pull clean Excel summaries of every approval they signed off during a quarter.",
    ],
    capabilitiesTitle: "Approver Export Features",
    capabilities: [
      "Captures gross, TDS, and net amounts for reviewed bills.",
      "Prints date range clearly on every sheet.",
      "Includes dedicated TDS breakdown sheet.",
    ],
    controlsParagraphs: [
      "Follows Approver visibility boundaries enforced on the server.",
    ],
    walkthroughSteps: [
      { step: "Open /export", detail: "Choose reporting period." },
      { step: "Generate Approver Pack", detail: "Download formatted Excel workbook." },
      { step: "Inspect Decisions", detail: "Audit approved vs. rejected totals." },
      { step: "Archive Review", detail: "Store for quarterly budget reviews." },
    ],
    faqs: [
      {
        question: "Can an Approver export cover a custom date range?",
        answer: "Yes. Any selected date range works and is printed on every sheet.",
      },
    ],
    relatedSlugs: ["/roles/approver-role", "/insights/role-formatted-excel-exports"],
    visualKind: "approval",
  },
  {
    slug: "/insights/finance-excel-export",
    title: "Finance Excel Export",
    eyebrow: "Accounting Exports",
    h1: "Finance Excel Workbooks Ready for Bookkeeping & Audits",
    lead: "Export paid and pending queue data alongside transaction references, payment dates, GST details, and the dedicated TDS sheet.",
    targetAudience: "Finance teams and external accountants",
    searchIntent: "Finance Excel export with TDS sheet in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 7, 9",
    keyFacts: [
      { label: "Scope", value: "Finance Queue" },
      { label: "Includes", value: "Refs, GST, TDS Tab" },
      { label: "Schedule", value: "On Demand or Scheduled" },
    ],
    overviewParagraphs: [
      "Designed for accounting closes, the Finance Excel export packages settlement references, GST carry-through metadata, and legal TDS deductions into one structured workbook.",
    ],
    capabilitiesTitle: "Finance Workbook Highlights",
    capabilities: [
      "Includes payment references and recorded (including back-dated) payout dates.",
      "Carries GST details captured at invoice entry.",
      "Dedicated TDS sheet separating deductions for challan prep.",
    ],
    controlsParagraphs: [
      "Can also be automated via Scheduled Email Reports so accountants receive monthly packs hands-free.",
    ],
    walkthroughSteps: [
      { step: "Finish Bank Payouts", detail: "Ensure payment refs and TDS challans are updated." },
      { step: "Open /export", detail: "Select month-end date range." },
      { step: "Download Finance Excel", detail: "Inspect main ledger + dedicated TDS sheet." },
      { step: "Import / Reconcile", detail: "Reconcile cleanly against bank statements." },
    ],
    faqs: [
      {
        question: "Can external accountants receive Finance exports automatically each month?",
        answer: "Yes. Schedule recurring monthly reports to any recipient email addresses.",
      },
    ],
    relatedSlugs: ["/insights/dedicated-tds-excel-worksheet", "/insights/scheduled-email-reports", "/payments/end-of-period-payment-and-tds-reconciliation"],
    visualKind: "tds",
  },
  {
    slug: "/insights/whole-company-super-exports",
    title: "Whole-Company Super Exports",
    eyebrow: "Full-Entity Pack",
    h1: "Export an Entire Company's Expenses & TDS Data at Once",
    lead: "Super Admins download complete whole-company Excel workbooks across any onboarded entity in one action.",
    targetAudience: "Super Admins and group auditors",
    searchIntent: "Super Admin whole-company Excel export in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 9, 11",
    keyFacts: [
      { label: "Role", value: "Super Admin" },
      { label: "Scope", value: "Whole Company" },
      { label: "Formats", value: "On Demand & Scheduled" },
    ],
    overviewParagraphs: [
      "When group leadership or legal auditors ask for an entire subsidiary's expense history, Super Admins export the whole company without requesting individual user pulls.",
    ],
    capabilitiesTitle: "Super Admin Export Features",
    capabilities: [
      "Covers all makers, approvers, and finance settlements inside the chosen entity.",
      "Prints chosen date range on every sheet with dedicated TDS tab.",
      "Available right alongside platform analytics and cross-company vendor reports.",
    ],
    controlsParagraphs: [
      "Logged in platform activity records for clean governance.",
    ],
    walkthroughSteps: [
      { step: "Open Super Admin", detail: "Navigate to /super-admin/reports." },
      { step: "Select Company & Dates", detail: "Choose target entity and period." },
      { step: "Run Full Export", detail: "Download complete formatted workbook." },
      { step: "Schedule Recurring", detail: "Set automated monthly delivery if desired." },
    ],
    faqs: [
      {
        question: "Who has permission to export an entire company at once?",
        answer: "Super Admins can export a whole company at once from the platform administration console.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/insights/role-formatted-excel-exports"],
    visualKind: "workspace",
  },
  {
    slug: "/insights/dedicated-tds-excel-worksheet",
    title: "Dedicated TDS Excel Worksheet",
    eyebrow: "Tax Export",
    h1: "A Dedicated TDS Sheet Built Into Every Finzola Export",
    lead: "Review section codes, withheld tax amounts, and challan deposit statuses in a clean worksheet separated from general expenses.",
    targetAudience: "Indian tax accountants and Finance",
    searchIntent: "Dedicated TDS sheet in Finzola Excel exports",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Tab", value: "Dedicated TDS Sheet" },
      { label: "Printed", value: "Date Range Header" },
      { label: "Sections", value: "All 15 Supported" },
    ],
    overviewParagraphs: [
      "Filtering TDS deductions out of general invoice spreadsheets creates errors. Finzola builds a dedicated TDS tab into exports so tax teams get section-ready schedules automatically.",
    ],
    capabilitiesTitle: "TDS Sheet Benefits",
    capabilities: [
      "Isolates TDS-applicable entries with exact section and rate.",
      "Reflects challan deposit tracking from the Finance TDS tab.",
      "Prints exact export date range at the top of the sheet.",
    ],
    controlsParagraphs: [
      "Matches live figures inside /finance TDS Payments tab.",
    ],
    walkthroughSteps: [
      { step: "Log Expenses With TDS", detail: "Select TDS section at entry." },
      { step: "Update Challans", detail: "Mark deposited items in Finance TDS tab." },
      { step: "Export Excel", detail: "Download workbook from /export." },
      { step: "Open TDS Tab", detail: "Use dedicated sheet for challan & return prep." },
    ],
    faqs: [
      {
        question: "Is the date range printed on the dedicated TDS sheet too?",
        answer: "Yes. Finzola prints the selected date range on every sheet of the export.",
      },
    ],
    relatedSlugs: ["/tax/preparing-tds-data-for-quarterly-filing", "/platform/tds-payments-tab", "/insights/finance-excel-export"],
    visualKind: "tds",
  },
  {
    slug: "/insights/scheduled-email-reports",
    title: "Scheduled Email Reports",
    eyebrow: "Automated Delivery",
    h1: "Receive Expense & TDS Reports in Your Inbox Automatically",
    lead: "Configure recurring reports to any recipient list across seven flexible schedules, or trigger one-time custom packs on demand.",
    targetAudience: "Org Admins, Super Admins, and leadership",
    searchIntent: "Schedule automated email expense reports in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 9, 11-12",
    keyFacts: [
      { label: "Schedules", value: "7 Recurring Options" },
      { label: "One-Time", value: "Custom Sections" },
      { label: "Recipients", value: "Any Email Address" },
    ],
    overviewParagraphs: [
      "Leadership, external CAs, and auditors stay informed without ever needing to log into the app. Finzola sends scheduled financial packs on your chosen calendar schedule.",
    ],
    capabilitiesTitle: "All 7 Report Schedules",
    capabilities: [
      "Every day, Every week, and Every 2 weeks.",
      "Monthly, 1st of the month, 15th of the month, last day, or any custom date.",
      "One-time custom report sending with selectable report sections.",
    ],
    controlsParagraphs: [
      "Managed per company at /scheduled-reports or platform-wide at /super-admin/scheduled-reports.",
    ],
    walkthroughSteps: [
      { step: "Open Scheduled Reports", detail: "Visit /scheduled-reports." },
      { step: "Select Schedule", detail: "Pick daily, weekly, bi-weekly, or monthly schedule." },
      { step: "Pick Sections & Emails", detail: "Choose content sections and recipients." },
      { step: "Save Schedule", detail: "Reports deliver automatically via configured SMTP." },
    ],
    faqs: [
      {
        question: "Can I send a report only once with specific selected sections?",
        answer: "Yes. Alongside the 7 recurring schedules, Finzola lets you send a one-time custom report with the exact sections you choose.",
      },
    ],
    relatedSlugs: ["/insights/daily-weekly-and-bi-weekly-report-schedules", "/insights/monthly-report-schedules-1st-15th-last-day-and-custom", "/insights/one-time-custom-section-reports"],
    visualKind: "digest",
  },
  {
    slug: "/insights/daily-weekly-and-bi-weekly-report-schedules",
    title: "Daily, Weekly & Bi-Weekly Report Schedules",
    eyebrow: "Operational Schedules",
    h1: "Stay on Top of Fast-Moving Spend With Daily, Weekly & Bi-Weekly Reports",
    lead: "Keep branch heads and finance leads aligned with automated operational summaries every day, week, or two weeks.",
    targetAudience: "Operations managers and Finance leads",
    searchIntent: "Daily and weekly scheduled expense reports in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Daily", value: "Every Day" },
      { label: "Weekly", value: "Every Week" },
      { label: "Bi-Weekly", value: "Every 2 Weeks" },
    ],
    overviewParagraphs: [
      "High-volume petty cash operations and active construction or logistics companies benefit from frequent spend check-ins rather than waiting for month-end.",
    ],
    capabilitiesTitle: "Operational Schedule Use Cases",
    capabilities: [
      "Every day: Daily cash outflow and petty cash pulse for high-velocity teams.",
      "Every week: Monday review of approved unpaid items and category totals.",
      "Every 2 weeks: Bi-weekly supplier payout and approval backlog summary.",
    ],
    controlsParagraphs: [
      "Recipients can include executives or external bookkeepers who never log into Finzola.",
    ],
    walkthroughSteps: [
      { step: "Select Schedule", detail: "Pick Daily, Weekly, or Every 2 weeks." },
      { step: "Define Recipients", detail: "Add manager and finance email addresses." },
      { step: "Select Sections", detail: "Include pending, paid, or category sections." },
      { step: "Run Automatically", detail: "Receive clean inbox summaries on schedule." },
    ],
    faqs: [
      {
        question: "How do scheduled reports differ from 10-minute email digests?",
        answer: "Email digests bundle real-time approval/payment events for active app users; scheduled reports deliver periodic reporting summaries to any chosen recipients.",
      },
    ],
    relatedSlugs: ["/insights/scheduled-email-reports", "/insights/monthly-report-schedules-1st-15th-last-day-and-custom"],
    visualKind: "digest",
  },
  {
    slug: "/insights/monthly-report-schedules-1st-15th-last-day-and-custom",
    title: "Monthly Report Schedules (1st, 15th, Last Day & Custom)",
    eyebrow: "Monthly Close Schedules",
    h1: "Monthly Financial Packs Timed to Your Exact Accounting Close",
    lead: "Deliver monthly summaries on the 1st of the month, 15th of the month, last day, or any custom calendar date.",
    targetAudience: "Finance controllers and auditors",
    searchIntent: "Monthly scheduled expense report dates in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Options", value: "1st, 15th, Last Day, Custom" },
      { label: "Tax Fit", value: "TDS & Close Cycles" },
      { label: "Recipients", value: "Any Email" },
    ],
    overviewParagraphs: [
      "Your accounting close may fall on the last day of the month, TDS prep may peak before the 7th and board packs may be due on the 15th. Finzola matches your exact monthly rhythm.",
    ],
    capabilitiesTitle: "Four Monthly Schedule Modes",
    capabilities: [
      "Monthly, 1st of the month for prior-month wrap-ups.",
      "Monthly, 15th of the month for mid-month budget reviews.",
      "Monthly, last day for month-end closing alignment.",
      "Monthly, any custom date tailored to local tax or board cycles.",
    ],
    controlsParagraphs: [
      "Super Admins can also configure scheduled reports across companies centrally.",
    ],
    walkthroughSteps: [
      { step: "Pick Monthly Option", detail: "Choose 1st, 15th, last day, or custom date." },
      { step: "Choose Sections", detail: "Include spend, vendor, and TDS data." },
      { step: "Add Stakeholders", detail: "Send to founders, CFOs, and auditors." },
      { step: "Automate Close", detail: "Eliminate manual monthly email assembly." },
    ],
    faqs: [
      {
        question: "Can we pick a custom monthly date such as the 5th for TDS review?",
        answer: "Yes. 'Monthly, any custom date' is one of Finzola's seven built-in report schedule options.",
      },
    ],
    relatedSlugs: ["/insights/scheduled-email-reports", "/tax/preparing-tds-data-for-quarterly-filing"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/one-time-custom-section-reports",
    title: "One-Time Custom Section Reports",
    eyebrow: "Ad-Hoc Packs",
    h1: "Send a One-Time Custom Report With Only the Sections You Choose",
    lead: "Dispatch targeted expense snapshots to auditors, board members, or project leads without creating permanent recurring schedules.",
    targetAudience: "Org Admins, Finance, and Super Admins",
    searchIntent: "One-time custom email reports in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 9",
    keyFacts: [
      { label: "Frequency", value: "One-Time Send" },
      { label: "Content", value: "Selectable Sections" },
      { label: "Audience", value: "Any Recipients" },
    ],
    overviewParagraphs: [
      "Sometimes a partner asks for a one-off vendor spend snapshot or an auditor asks for specific period sections. Finzola lets you compose and dispatch a tailored one-time report directly.",
    ],
    capabilitiesTitle: "Custom Send Benefits",
    capabilities: [
      "Pick exact sections relevant to the recipient.",
      "Dispatch immediately without altering recurring schedules.",
      "Keep external stakeholders informed without setup user logins.",
    ],
    controlsParagraphs: [
      "Respects company boundaries and configured SMTP delivery.",
    ],
    walkthroughSteps: [
      { step: "Open Reports", detail: "Go to scheduled/custom report builder." },
      { step: "Select Sections", detail: "Check only the sections needed." },
      { step: "Enter Recipients", detail: "Add stakeholder email addresses." },
      { step: "Dispatch Once", detail: "Send clean report immediately." },
    ],
    faqs: [
      {
        question: "Do recipients need a Finzola account to read a one-time custom report?",
        answer: "No. Reports and Excel exports let data reach finance teams, auditors, and vendors who never log in.",
      },
    ],
    relatedSlugs: ["/insights/scheduled-email-reports", "/integrations/smtp-and-cloud-storage"],
    visualKind: "digest",
  },
  {
    slug: "/insights/cross-company-platform-analytics",
    title: "Cross-Company Platform Analytics",
    eyebrow: "Route: /super-admin/analytics",
    h1: "Monthly Spend Trends, Company Comparisons & Top Submitters Across the Platform",
    lead: "Give Super Admins a consolidated view of spend across every company, category, status breakdown, and top submitter.",
    targetAudience: "Super Admins and group executives",
    searchIntent: "Cross-company analytics in Finzola Super Admin",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/analytics",
    keyFacts: [
      { label: "Route", value: "/super-admin/analytics" },
      { label: "Dimensions", value: "Trends, Co., Category, Status" },
      { label: "Role", value: "Super Admin" },
    ],
    overviewParagraphs: [
      "While standard company dashboards preserve entity isolation, group leadership needs consolidated visibility across all companies on the platform.",
    ],
    capabilitiesTitle: "Included Platform Metrics",
    capabilities: [
      "Monthly spend trends across the entire platform.",
      "Spend breakdown by company and by expense category.",
      "Status breakdowns (pending, approved, rejected, paid).",
      "Top submitters leaderboard for operational insight.",
    ],
    controlsParagraphs: [
      "Restricted strictly to Super Admins inside /super-admin/analytics.",
    ],
    walkthroughSteps: [
      { step: "Open Super Admin", detail: "Visit /super-admin/analytics." },
      { step: "Inspect Trends", detail: "Track month-over-month platform volume." },
      { step: "Compare Companies", detail: "Spot highest-spend entities and categories." },
      { step: "Drill Into Reports", detail: "Run platform or whole-company Excel exports." },
    ],
    faqs: [
      {
        question: "Can regular Org Admins view cross-company analytics?",
        answer: "No. Org Admins only see analytics for their assigned company; cross-company analytics belong to the Super Admin console.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/insights/whole-company-super-exports", "/roles/super-admin-role"],
    visualKind: "calendar",
  },
  {
    slug: "/insights/status-breakdowns-and-top-submitters",
    title: "Status Breakdowns & Top Submitters",
    eyebrow: "Operational Diagnostics",
    h1: "Diagnose Approval Bottlenecks & High-Volume Submitters Across Entities",
    lead: "Pair Super Admin status breakdowns with Staff Pending views to keep approval queues flowing smoothly.",
    targetAudience: "Super Admins and Org Admins",
    searchIntent: "Monitor expense status breakdowns and top submitters in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 9, 11",
    keyFacts: [
      { label: "Statuses", value: "Pending, Approved, Paid, Rejected" },
      { label: "People", value: "Top Submitters & Pending" },
      { label: "Goal", value: "Fast Cycle Times" },
    ],
    overviewParagraphs: [
      "High volumes of pending or rejected bills signal either unclear policies or missing spend limits. Status and submitter insights pinpoint exactly where coaching helps.",
    ],
    capabilitiesTitle: "Diagnostic Insights",
    capabilities: [
      "Ratio of approved/paid vs. pending or rejected expenses.",
      "Top submitters across platform companies.",
      "Staff pending queue counts per person inside each company.",
    ],
    controlsParagraphs: [
      "Helps Org Admins calibrate personal spend limits where repetitive low-risk submissions clog approvers.",
    ],
    walkthroughSteps: [
      { step: "Inspect Status Mix", detail: "Check pending vs. paid proportions." },
      { step: "Identify Top Submitters", detail: "Spot teams submitting highest invoice volumes." },
      { step: "Tune Spend Limits", detail: "Adjust personal auto-approval limits if appropriate." },
      { step: "Monitor Improvement", detail: "Watch pending backlog drop." },
    ],
    faqs: [
      {
        question: "How can Org Admins reduce repetitive small approvals?",
        answer: "By configuring appropriate personal spend limits for Petty Cash and Vendor Payments inside /users.",
      },
    ],
    relatedSlugs: ["/insights/cross-company-platform-analytics", "/insights/staff-pending-requests-view", "/roles/personal-spend-limits"],
    visualKind: "workspace",
  },
];

export const INSIGHTS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("insights", t)
);
