import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

function makeTdsSectionTopic(params: {
  slug: string;
  code: string;
  name: string;
  title?: string;
  lead: string;
  rateSummary: string;
  examples: string[];
}): TopicBlueprint {
  return {
    slug: params.slug,
    title: params.title ?? `Section ${params.code}: ${params.name}`,
    eyebrow: "Indian TDS Section",
    h1: `Managing Section ${params.code} (${params.name}) in Finzola`,
    lead: params.lead,
    layoutVariant: "tax-spec",
    targetAudience: "Makers, Approvers, and Indian Finance teams",
    searchIntent: `How to handle TDS Section ${params.code} invoices in Finzola`,
    sourceRef: "finzola.com verified TDS section enum; Product Overview PDF pp. 5-7",
    keyFacts: [
      { label: "TDS Section", value: `Section ${params.code}` },
      { label: "Typical Rate", value: params.rateSummary },
      { label: "Tracking", value: "Entry -> Challan" },
    ],
    overviewParagraphs: [
      `Finzola natively includes Section ${params.code} (${params.name}) in the new-expense TDS selector, approval summary card, payment queue search, TDS Payments tab, and dedicated Excel export sheet.`,
      `When a Maker selects Section ${params.code} at entry, Finzola calculates the withheld TDS and net vendor payout automatically so Finance pays the right net figure and tracks the deducted tax through challan deposit.`,
    ],
    capabilitiesTitle: `Section ${params.code} Workflow Support`,
    capabilities: [
      ...params.examples,
      `Search Awaiting Payment and Paid tabs directly by Section ${params.code}.`,
      "Separated automatically into Outstanding vs. Deposited TDS in the TDS Payments tab.",
    ],
    controlsParagraphs: [
      "Approvers review gross invoice total, Section " +
        params.code +
        " TDS deduction, and net payable side by side before authorizing payout.",
    ],
    walkthroughSteps: [
      { step: "Upload Invoice", detail: "AI extracts vendor, invoice no., and GST amounts." },
      { step: `Pick Section ${params.code}`, detail: `Select Section ${params.code} and rate (${params.rateSummary}).` },
      { step: "Approve & Pay Net", detail: "Approver checks net payable; Finance settles with proof." },
      { step: "Record Challan", detail: "Log challan reference & deposit date in TDS tab." },
    ],
    faqs: [
      {
        question: `Can Finance filter payment queues specifically for Section ${params.code}?`,
        answer: `Yes. Finzola lets Finance search both Awaiting Payment and Paid queues by TDS section (${params.code}) or TDS amount.`,
      },
    ],
    relatedSlugs: [
      "/tax/indian-tds-workflow-overview",
      "/tax/tds-challan-and-deposits",
      "/calculators/tds-and-net-payable-calculator",
      "/platform/tds-payments-tab",
    ],
    visualKind: "tds",
  };
}

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/tax",
    title: "Tax",
    eyebrow: "Regional Tax Control",
    h1: "Indian GST & TDS and UAE VAT Built Directly Into Expense Workflows",
    lead: "Handle 15 Indian TDS sections, challan deposit tracking, Indian GST carry-through, and UAE VAT / TRN compliance inside one unified system.",
    layoutVariant: "hub",
    targetAudience: "Finance teams, tax accountants, and controllers",
    searchIntent: "Finzola India TDS GST and UAE VAT tax compliance",
    sourceRef: "Finzola Product Overview PDF pp. 3, 5-9; finzola.com TDS list",
    keyFacts: [
      { label: "India TDS", value: "15 Sections + Challans" },
      { label: "India GST", value: "OCR + Auto-Fetch" },
      { label: "UAE VAT", value: "TRN + VAT Invoices" },
    ],
    overviewParagraphs: [
      "Finzola eliminates manual end-of-month tax spreadsheets by capturing tax classification at invoice entry and carrying it intact through approvals, payments, challans, and Excel exports.",
      "Organizations operating in India, the UAE, or both corridors work inside tailored native tax structures.",
    ],
    capabilitiesTitle: "Tax Compliance Pillars",
    capabilities: [
      "Indian TDS section & rate selection at entry across all 15 supported sections.",
      "Dedicated TDS Payments tab separating Outstanding vs. Deposited challans.",
      "Indian GST invoice reading, GSTIN vendor auto-fetch, PAN & TAN records.",
      "UAE VAT invoice reading, TRN storage, and AED/IBAN settlement tracking.",
    ],
    controlsParagraphs: [
      "Dedicated TDS sheets inside role-formatted Excel exports keep legal filing preparation clean and auditable.",
    ],
    walkthroughSteps: [
      { step: "Capture at Entry", detail: "AI reads GST/VAT and Maker selects TDS section." },
      { step: "Verify on Approval", detail: "Approver checks gross, TDS, and net payable." },
      { step: "Pay Net & Log Challan", detail: "Finance pays net amount and logs TDS challan ref." },
      { step: "Export Tax Packs", detail: "Download Excel workbooks with dedicated TDS tab." },
    ],
    faqs: [
      {
        question: "Which two tax systems does Finzola support natively?",
        answer: "India (GST, TDS, PAN, TAN, IFSC, UPI) and the United Arab Emirates (VAT, TRN, IBAN, SWIFT/BIC, AED).",
      },
    ],
    relatedSlugs: ["/tax/indian-tds-workflow-overview", "/tax/tds-challan-and-deposits", "/tax/indian-gst-invoice-handling", "/tax/uae-vat-and-trn-compliance"],
    visualKind: "tds",
  },
  {
    slug: "/tax/indian-tds-workflow-overview",
    title: "Indian TDS Workflow Overview",
    eyebrow: "India Tax Compliance",
    h1: "End-to-End TDS Workflow From Invoice Entry to Challan Deposit",
    lead: "Select TDS sections at capture, display net payable on approvals, search queues by TDS, and reconcile challans in one place.",
    layoutVariant: "tax-spec",
    targetAudience: "Indian Makers, Approvers, and Finance",
    searchIntent: "How Indian TDS works inside Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5-7, 9",
    keyFacts: [
      { label: "Sections", value: "15 Supported" },
      { label: "Formula", value: "Taxable Base x Rate" },
      { label: "Export", value: "Dedicated TDS Sheet" },
    ],
    overviewParagraphs: [
      "In Finzola, TDS is not an afterthought. Choosing the TDS section and rate at expense entry automatically determines the withheld TDS amount and vendor net payable.",
    ],
    capabilitiesTitle: "4-Step TDS Lifecycle",
    capabilities: [
      "Step 1: Choose TDS section & rate during expense capture.",
      "Step 2: Approver verifies gross, TDS deduction, and net payable on one screen.",
      "Step 3: Finance settles net payable and searches queue by TDS amount or section.",
      "Step 4: Finance logs government deposit challan ref and date in TDS Payments tab.",
    ],
    controlsParagraphs: [
      "Outstanding and deposited TDS stay clearly separated and export straight into dedicated TDS Excel worksheets.",
    ],
    walkthroughSteps: [
      { step: "Select Section", detail: "Pick from 15 verified sections (e.g., 194C, 194J, 194I)." },
      { step: "Check Net Payout", detail: "Verify gross minus TDS equals vendor payment." },
      { step: "Pay Vendor Net", detail: "Log transaction reference and proof." },
      { step: "Deposit Challan", detail: "Enter challan number and deposit date." },
    ],
    faqs: [
      {
        question: "How does Finzola avoid deducting TDS on GST?",
        answer: "TDS calculations apply to the taxable base value (excluding GST), as demonstrated in Finzola's ₹1,18,000 gross / ₹2,000 194C example.",
      },
    ],
    relatedSlugs: ["/tax/tds-challan-and-deposits", "/tax/preparing-tds-data-for-quarterly-filing", "/calculators/tds-and-net-payable-calculator"],
    visualKind: "tds",
  },
  {
    slug: "/tax/tds-challan-and-deposits",
    title: "TDS Challan & Deposits",
    eyebrow: "Legal Remittance",
    h1: "Track Deducted TDS to Every Government Challan Deposit",
    lead: "Use Finance's dedicated TDS Payments tab to mark tax deposited with challan reference numbers and exact deposit dates.",
    layoutVariant: "tax-spec",
    targetAudience: "Indian Finance and tax compliance teams",
    searchIntent: "Track TDS challan reference and deposit date in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 7",
    keyFacts: [
      { label: "Tab", value: "TDS Payments" },
      { label: "Fields", value: "Challan Ref & Date" },
      { label: "States", value: "Outstanding vs Deposited" },
    ],
    overviewParagraphs: [
      "Monthly TDS deposits require exact traceability linking each vendor invoice deduction to its government challan receipt. Finzola tracks this right inside /finance.",
    ],
    capabilitiesTitle: "Challan Tracking Features",
    capabilities: [
      "Consolidated list of tax deducted across every company expense.",
      "Mark TDS as deposited with challan / reference number and date of deposit.",
      "Strict separation between Outstanding TDS and Deposited TDS.",
    ],
    controlsParagraphs: [
      "Clean challan tracking eliminates missing deductions ahead of monthly due dates and quarterly returns.",
    ],
    walkthroughSteps: [
      { step: "Open TDS Tab", detail: "View all outstanding TDS deductions." },
      { step: "Remit Legal Tax", detail: "Deposit aggregate TDS via government portal." },
      { step: "Mark Deposited", detail: "Enter challan reference number and deposit date." },
      { step: "Export Verification", detail: "Review Deposited status on TDS Excel sheet." },
    ],
    faqs: [
      {
        question: "Are outstanding and deposited TDS mixed in the same list?",
        answer: "No. Finzola separates outstanding and deposited TDS so teams know immediately what remains unpaid to the government.",
      },
    ],
    relatedSlugs: ["/platform/tds-payments-tab", "/tax/separating-outstanding-vs-deposited-tds", "/tax/preparing-tds-data-for-quarterly-filing"],
    visualKind: "tds",
  },
  {
    slug: "/tax/separating-outstanding-vs-deposited-tds",
    title: "Separating Outstanding Vs. Deposited TDS",
    eyebrow: "Liability Clarity",
    h1: "Always Know Which TDS Deductions Remain Outstanding vs. Deposited",
    lead: "Maintain instant visibility into unpaid legal TDS liabilities separate from completed challan settlements.",
    layoutVariant: "tax-spec",
    targetAudience: "Tax controllers and Finance teams",
    searchIntent: "Track unpaid vs paid TDS deductions in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 7",
    keyFacts: [
      { label: "Separation", value: "Outstanding / Deposited" },
      { label: "Filterable", value: "By Vendor & Section" },
      { label: "Export", value: "Ready for Filing" },
    ],
    overviewParagraphs: [
      "As vendor invoices are paid daily, deducted TDS accrues until monthly challan remittance. Keeping outstanding liabilities separated from deposited challans prevents double payments or missed sections.",
    ],
    capabilitiesTitle: "Liability Controls",
    capabilities: [
      "Real-time view of unpaid TDS awaiting challan deposit.",
      "Archived view of challan-linked settled deductions.",
      "Supports rapid reconciliation by section code.",
    ],
    controlsParagraphs: [
      "Exports mirror this exact separation on the dedicated TDS worksheet.",
    ],
    walkthroughSteps: [
      { step: "Check Outstanding", detail: "Filter unpaid TDS items before monthly due date." },
      { step: "Group by Section", detail: "Sum totals per section (194C, 194J, 194I, etc.)." },
      { step: "Deposit & Tag", detail: "Apply challan number and date." },
      { step: "Verify Zero Balance", detail: "Confirm all due items moved to Deposited." },
    ],
    faqs: [
      {
        question: "Can I estimate monthly challan liabilities before marking deposits?",
        answer: "Yes. Check the TDS Payments tab or use Finzola's Batch Invoice Calculator.",
      },
    ],
    relatedSlugs: ["/tax/tds-challan-and-deposits", "/tax/preparing-tds-data-for-quarterly-filing", "/insights/dedicated-tds-excel-worksheet"],
    visualKind: "tds",
  },
  {
    slug: "/tax/preparing-tds-data-for-quarterly-filing",
    title: "Preparing TDS Data For Quarterly Filing",
    eyebrow: "Export & Return Prep",
    h1: "Export Clean Section-Wise TDS & Challan Schedules for Filing",
    lead: "Pull formatted Excel workbooks featuring a dedicated TDS sheet linking vendor PAN/TAN, section, deduction, and challan reference.",
    layoutVariant: "tax-spec",
    targetAudience: "Chartered Accountants and tax teams",
    searchIntent: "Prepare Indian TDS return data using Finzola Excel export",
    sourceRef: "Finzola Product Overview PDF pp. 7-9",
    keyFacts: [
      { label: "Sheet", value: "Dedicated TDS Excel Tab" },
      { label: "Vendor IDs", value: "PAN & TAN Stored" },
      { label: "Audit", value: "Challan Ref Included" },
    ],
    overviewParagraphs: [
      "Quarterly TDS return preparation depends on accurate vendor PANs, section codes, base amounts, deductions, and challan numbers, all captured naturally during Finzola's regular workflow.",
    ],
    capabilitiesTitle: "Return-Ready Data",
    capabilities: [
      "Vendor PAN and TAN stored cleanly on India vendor records.",
      "Dedicated TDS sheet included in Finzola Excel exports.",
      "Date range printed explicitly on every exported sheet.",
    ],
    controlsParagraphs: [
      "Scheduled monthly reports can even deliver updated TDS packs directly to external tax advisors.",
    ],
    walkthroughSteps: [
      { step: "Verify Vendor PANs", detail: "Confirm PAN/TAN on registered India vendors." },
      { step: "Verify Challans", detail: "Confirm all monthly deposits are logged in TDS tab." },
      { step: "Export Workbook", detail: "Download Finance or Super Admin Excel export." },
      { step: "Share With Tax Team", detail: "Deliver dedicated TDS sheet for quarterly return." },
    ],
    faqs: [
      {
        question: "Does Finzola store both vendor PAN and TAN?",
        answer: "Yes. India GST-ready vendor records support GST number, PAN, and TAN.",
      },
    ],
    relatedSlugs: ["/insights/dedicated-tds-excel-worksheet", "/vendors/vendor-pan-and-tan-storage", "/tax/tds-challan-and-deposits"],
    visualKind: "tds",
  },
  // All 15 Verified Indian TDS Sections
  makeTdsSectionTopic({
    slug: "/tax/section-194c-contractors",
    code: "194C",
    name: "Contractor Payments",
    title: "Section 194C (Contractors)",
    lead: "Handle logistics, construction, housekeeping, printing, and contractor invoices under Section 194C at 1% or 2%.",
    rateSummary: "1% (Ind/HUF) · 2% (Others)",
    examples: [
      "Ideal for transport, freight, maintenance, and contractor bills (such as Finzola's Northline Logistics 194C @ 2% example).",
      "Automatically deducts 1% or 2% on taxable base value while preserving GST.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194j-professional",
    code: "194J",
    name: "Professional & Technical Fees",
    title: "Section 194J (Professional)",
    lead: "Deduct TDS on legal, audit, consulting, architecture, medical, and technical service invoices at 10% or 2%.",
    rateSummary: "10% (Prof.) · 2% (Technical)",
    examples: [
      "Supports legal, accounting, consulting, design, and technical contractor retainers.",
      "Clean separation between 10% professional and 2% technical fee rates.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194i-rent-payments",
    code: "194I",
    name: "Rent Payments",
    lead: "Track TDS on office leases, warehouse rentals, furniture, and machinery/equipment hire under Section 194I.",
    rateSummary: "10% (Building) · 2% (Machinery)",
    examples: [
      "Covers monthly branch office, warehouse, and equipment rental invoices.",
      "Maps cleanly to recurring monthly payment schedules.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194h-commission-and-brokerage",
    code: "194H",
    name: "Commission & Brokerage",
    lead: "Capture and reconcile TDS on sales commissions, agency retainers, and brokerage payouts under Section 194H.",
    rateSummary: "2% Standard Rate",
    examples: [
      "Supports channel partner commissions and real estate/commercial brokerage bills.",
      "Tracks net payout and commission challan status cleanly.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194a-interest-other-than-securities",
    code: "194A",
    name: "Interest Other Than Securities",
    lead: "Track TDS deductions on non-bank commercial interest payouts and vendor late-payment interest under Section 194A.",
    rateSummary: "10% Standard Rate",
    examples: [
      "Captures commercial interest settlements outside bank securities.",
      "Integrates with challan tracking and Finance export sheets.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194q-purchase-of-goods",
    code: "194Q",
    name: "Purchase of Goods",
    lead: "Apply 0.1% TDS accurately on qualifying high-value goods procurement invoices under Section 194Q.",
    rateSummary: "0.1% on Qualifying Value",
    examples: [
      "Supports high-value inventory, raw material, and equipment procurement.",
      "Calculates precise 0.1% deductions on taxable purchase value.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194o-e-commerce-transactions",
    code: "194O",
    name: "E-Commerce Transactions",
    lead: "Classify marketplace and e-commerce operator participant deductions cleanly under Section 194O.",
    rateSummary: "0.1% Standard Rate",
    examples: [
      "Tags e-commerce transactions cleanly at entry.",
      "Reconciles across Finance queues and Excel exports.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-195-payments-to-non-residents",
    code: "195",
    name: "Payments to Non-Residents",
    lead: "Manage cross-border vendor remittances and foreign service invoices subject to Section 195 withholding.",
    rateSummary: "Legal / DTAA Rate",
    examples: [
      "Supports cross-border SaaS, foreign consulting, and non-resident vendor invoices.",
      "Pairs with multi-currency and international SWIFT/IBAN vendor records.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194ia-sale-of-immovable-property",
    code: "194IA",
    name: "Sale of Immovable Property",
    lead: "Record 1% TDS on qualifying immovable property acquisition settlements under Section 194IA.",
    rateSummary: "1% on Consideration",
    examples: [
      "Tracks property purchase consideration and 1% legal deduction.",
      "Maintains uploaded agreement and payment proof alongside challan ref.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194d-insurance-commission",
    code: "194D",
    name: "Insurance Commission",
    lead: "Track TDS on insurance solicitation or procurement commission payouts under Section 194D.",
    rateSummary: "5% Standard Rate",
    examples: [
      "Dedicated classification inside Finzola's TDS selector.",
      "Separates withheld tax into TDS Payments tab for deposit tracking.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194r-benefits-and-perquisites",
    code: "194R",
    name: "Benefits & Perquisites",
    lead: "Classify business-related vendor benefits, incentives, or perquisites subject to 10% TDS under Section 194R.",
    rateSummary: "10% Legal Rate",
    examples: [
      "Supports dealer incentives, event perks, and promotional benefits.",
      "Ensures tax compliance is logged alongside marketing/events spend.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-192-salary-tds",
    code: "192",
    name: "Salary TDS",
    lead: "Tag employee salary tax withholding records under Section 192 when tracking payroll-related payments.",
    rateSummary: "Slab-Based Effective %",
    examples: [
      "Supports Section 192 classification in Finzola's verified TDS section list.",
      "Tracks challan reference alongside company tax deposits.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-192a-pf-withdrawals",
    code: "192A",
    name: "PF Withdrawals",
    lead: "Classify taxable Employee Provident Fund withdrawal payouts under Section 192A cleanly.",
    rateSummary: "10% (With PAN)",
    examples: [
      "Included in Finzola's complete 15-section TDS registry.",
      "Exports cleanly into dedicated TDS compliance worksheets.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194-tds-on-dividend",
    code: "194",
    name: "TDS on Dividend",
    lead: "Track dividend distribution tax withholding under Section 194 with clear challan reconciliation.",
    rateSummary: "10% Standard Rate",
    examples: [
      "Captures Section 194 dividend deductions cleanly.",
      "Tracks deposit challan reference and payment proof together.",
    ],
  }),
  makeTdsSectionTopic({
    slug: "/tax/section-194b-lottery-and-prize-winnings",
    code: "194B",
    name: "Lottery & Prize Winnings",
    lead: "Classify promotional prize or contest payout deductions under Section 194B at 30%.",
    rateSummary: "30% Flat Rate",
    examples: [
      "Supports promotional event prize settlements subject to Section 194B.",
      "Links Events category spend with compliant 30% withholding.",
    ],
  }),
  // GST & UAE VAT pages (5 more -> total 25!)
  {
    slug: "/tax/indian-gst-invoice-handling",
    title: "Indian GST Invoice Handling",
    eyebrow: "India Indirect Tax",
    h1: "Extract & Preserve Indian GST Details Across the Entire Expense Lifecycle",
    lead: "AI reads GST invoices at entry and carries GST details cleanly through approvals, payments, and Excel exports.",
    layoutVariant: "tax-spec",
    targetAudience: "Indian accounting and operations teams",
    searchIntent: "Indian GST invoice processing in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 5, 8",
    keyFacts: [
      { label: "OCR", value: "Indian GST Tuned" },
      { label: "Carried To", value: "Approvals & Exports" },
      { label: "Vendor ID", value: "GSTIN Auto-Fetch" },
    ],
    overviewParagraphs: [
      "Manual GST data re-entry wastes hours during GSTR reconciliation. Finzola reads GST figures straight from the supplier PDF and preserves them across every stage.",
    ],
    capabilitiesTitle: "GST Support",
    capabilities: [
      "OCR extraction for digital, scanned, and rotated GST invoices.",
      "GST details carried automatically into approvals, payments, and Excel.",
      "Pairs with interactive Indian GST Inclusive/Exclusive Calculator.",
    ],
    controlsParagraphs: [
      "Every registered India vendor record stores verified GSTIN alongside PAN and TAN.",
    ],
    walkthroughSteps: [
      { step: "Upload GST Invoice", detail: "Attach supplier tax invoice." },
      { step: "Verify AI Read", detail: "Confirm extracted GST amounts and base." },
      { step: "Apply TDS if Needed", detail: "Compute TDS strictly on taxable base." },
      { step: "Export for Filing", detail: "Download clean Excel workbook." },
    ],
    faqs: [
      {
        question: "Do GST details stay attached after Finance pays an invoice?",
        answer: "Yes. GST details captured at entry carry through approvals, payments, and exports.",
      },
    ],
    relatedSlugs: ["/capture/indian-gst-invoice-ocr", "/tax/gst-number-lookup-and-auto-fetch", "/calculators/indian-gst-breakdown-calculator"],
    visualKind: "capture",
  },
  {
    slug: "/tax/gst-number-lookup-and-auto-fetch",
    title: "GST Number Lookup & Auto-Fetch",
    eyebrow: "Automated Vendor Data",
    h1: "Enter a GST Number & Fetch Registered Business Details Automatically",
    lead: "Avoid misspelled legal names or wrong addresses when onboarding Indian vendors, let Finzola pull registered business details from GSTIN.",
    layoutVariant: "tax-spec",
    targetAudience: "Indian Finance and Org Admins",
    searchIntent: "GSTIN auto-fetch for vendor onboarding in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Input", value: "15-Char GSTIN" },
      { label: "Output", value: "Registered Business Details" },
      { label: "Error Risk", value: "Dramatically Reduced" },
    ],
    overviewParagraphs: [
      "Typing long legal trade names manually leads to duplicate vendor records and GST mismatches. Finzola lets teams enter a vendor's GST number and automatically fetches registered business details.",
    ],
    capabilitiesTitle: "GSTIN Lookup Benefits",
    capabilities: [
      "Auto-populates official registered business details from GSTIN.",
      "Stores PAN and TAN alongside GST number in one India vendor card.",
      "Speeds up both direct vendor creation and approval-time onboarding.",
    ],
    controlsParagraphs: [
      "Verified vendor masters keep spend grouping accurate across Insights and Excel exports.",
    ],
    walkthroughSteps: [
      { step: "Open Add Vendor", detail: "Select India vendor inside /vendors." },
      { step: "Enter GSTIN", detail: "Type supplier's GST registration number." },
      { step: "Auto-Fetch", detail: "Review populated official business details." },
      { step: "Add Bank & UPI", detail: "Save IFSC, account number, and UPI ID." },
    ],
    faqs: [
      {
        question: "Can GSTIN auto-fetch be used when adding a vendor from a new invoice?",
        answer: "Yes. New India vendors created during approval support GSTIN lookup and full banking setup.",
      },
    ],
    relatedSlugs: ["/vendors/india-gst-ready-vendors", "/vendors/automatic-gstin-business-fetch", "/tax/indian-gst-invoice-handling"],
    visualKind: "vendor-in",
  },
  {
    slug: "/tax/uae-vat-and-trn-compliance",
    title: "UAE VAT & TRN Compliance",
    eyebrow: "UAE Tax Framework",
    h1: "Built-In UAE VAT Invoice Reading & TRN Vendor Tracking",
    lead: "Manage UAE entity expenses in AED with AI VAT invoice extraction, Tax Registration Number (TRN) records, and IBAN/SWIFT settlements.",
    layoutVariant: "tax-spec",
    targetAudience: "UAE Finance teams, controllers, and group CFOs",
    searchIntent: "UAE VAT and TRN expense management in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 5, 8",
    keyFacts: [
      { label: "Tax ID", value: "TRN (Tax Reg. Number)" },
      { label: "Currency", value: "AED & Others" },
      { label: "Banking", value: "IBAN & SWIFT/BIC" },
    ],
    overviewParagraphs: [
      "UAE VAT compliance requires tracking supplier TRNs and accurate 5% VAT totals across tax invoices. Finzola supports UAE VAT natively from initial invoice upload to AED settlement.",
    ],
    capabilitiesTitle: "UAE Compliance Features",
    capabilities: [
      "OCR + AI extraction tuned for UAE VAT tax invoices.",
      "Dedicated TRN field on every UAE vendor profile.",
      "IBAN, SWIFT/BIC, account holder, and AED / multi-currency support.",
    ],
    controlsParagraphs: [
      "UAE entities maintain isolated vendor masters, payment calendars, and scheduled reports separate from Indian subsidiaries.",
    ],
    walkthroughSteps: [
      { step: "Onboard UAE Entity", detail: "Select United Arab Emirates & AED base currency." },
      { step: "Store Vendor TRN", detail: "Save TRN, IBAN, and SWIFT/BIC per supplier." },
      { step: "Capture VAT Bills", detail: "AI reads UAE VAT invoices automatically." },
      { step: "Export & Reconcile", detail: "Track AED spend and download period Excel packs." },
    ],
    faqs: [
      {
        question: "Does Finzola support UAE TRN alongside Indian GST in the same group?",
        answer: "Yes. One Finzola deployment supports Indian entities (GST/TDS) and UAE entities (VAT/TRN) natively under one unified login.",
      },
    ],
    relatedSlugs: ["/tax/uae-vat-invoice-capture-and-extraction", "/vendors/uae-vat-ready-vendors", "/calculators/uae-5-vat-calculator"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/tax/uae-vat-invoice-capture-and-extraction",
    title: "UAE VAT Invoice Capture & Extraction",
    eyebrow: "UAE OCR",
    h1: "Extract UAE Supplier, VAT & Line Items Automatically",
    lead: "Eliminate manual data entry on Dubai and UAE supplier tax invoices with OCR + AI extraction built for VAT.",
    layoutVariant: "tax-spec",
    targetAudience: "UAE operations and finance teams",
    searchIntent: "Extract UAE VAT invoice amounts automatically",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Input", value: "PDF, JPG, PNG" },
      { label: "Reads", value: "Vendor, Date, VAT, Lines" },
      { label: "Check", value: "Total vs. Words" },
    ],
    overviewParagraphs: [
      "UAE businesses collect tax invoices from logistics, hospitality, consulting, and software vendors. Finzola extracts vendor name, invoice number, date, VAT figures, and line items cleanly.",
    ],
    capabilitiesTitle: "Extraction Highlights",
    capabilities: [
      "Handles both digital PDFs and scanned/rotated UAE bills.",
      "Cross-checks numeric AED total against written words.",
      "Flags duplicate invoice numbers before creation.",
    ],
    controlsParagraphs: [
      "UAE expenses follow the identical server-enforced approval, spend-limit, and pool checks.",
    ],
    walkthroughSteps: [
      { step: "Upload Tax Invoice", detail: "Drop UAE supplier PDF or scan." },
      { step: "Verify AI Fields", detail: "Review AED amounts and VAT lines." },
      { step: "Approve", detail: "Route to UAE Approver or auto-approve." },
      { step: "Settle via IBAN", detail: "Finance wires AED and attaches proof." },
    ],
    faqs: [
      {
        question: "Can UAE companies use Finzola's UAE 5% VAT Calculator?",
        answer: "Yes. Use our interactive UAE VAT Calculator for quick exclusive or inclusive 5% VAT verification.",
      },
    ],
    relatedSlugs: ["/capture/uae-vat-invoice-ocr", "/calculators/uae-5-vat-calculator", "/tax/uae-vat-and-trn-compliance"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/tax/operating-india-and-uae-tax-workflows-together",
    title: "Operating India & UAE Tax Workflows Together",
    eyebrow: "Dual-Region Architecture",
    h1: "Run India (GST/TDS) & UAE (VAT/TRN) Companies From One Login",
    lead: "Keep India and UAE tax rules cleanly separated by entity while giving group finance unified visibility and instant workspace switching.",
    layoutVariant: "tax-spec",
    targetAudience: "Group CFOs and shared finance teams",
    searchIntent: "Manage India GST TDS and UAE VAT companies in one tool",
    sourceRef: "Finzola Product Overview PDF pp. 3-4, 8, 11",
    keyFacts: [
      { label: "Entities", value: "Isolated Per Country" },
      { label: "Access", value: "1 Switcher Login" },
      { label: "Oversight", value: "Super Admin Console" },
    ],
    overviewParagraphs: [
      "Many modern groups operate operating companies in India alongside regional headquarters in Dubai. Finzola eliminates maintaining two disconnected expense platforms.",
    ],
    capabilitiesTitle: "Dual-Region Advantages",
    capabilities: [
      "India entity enforces GSTIN, PAN/TAN, 15 TDS sections, and challan deposits.",
      "UAE entity enforces TRN, 5% VAT invoices, IBAN, SWIFT/BIC, and AED workflows.",
      "Shared finance staff switch entities in one click via /select-context.",
    ],
    controlsParagraphs: [
      "Row-level company isolation guarantees Indian vendor TDS settings never bleed into UAE VAT transactions.",
    ],
    walkthroughSteps: [
      { step: "Onboard Both Entities", detail: "Set India (INR) and UAE (AED) during setup." },
      { step: "Configure Regional Vendors", detail: "Build separate vendor masters per company." },
      { step: "Switch Easily", detail: "Work both queues from one login." },
      { step: "Consolidate in Super Admin", detail: "Track platform spend and export packs." },
    ],
    faqs: [
      {
        question: "Are vendor records shared automatically between an Indian and a UAE company?",
        answer: "No. Every vendor is stored once per company for clean isolation, while Super Admins view a cross-company directory.",
      },
    ],
    relatedSlugs: ["/about-us/india-and-uae-native-support", "/use-cases/india-uae-operations", "/vendors"],
    visualKind: "workspace",
  },
];

export const TAX_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("tax", t)
);

