import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/capture",
    title: "Capture",
    eyebrow: "03 / Capturing Expenses",
    h1: "Upload the Invoice. Finzola Does the Typing.",
    lead: "Built around real invoices: OCR and AI extraction read Indian GST and UAE VAT documents, apply TDS rules, flag duplicates, and route cleanly.",
    layoutVariant: "hub",
    targetAudience: "Makers, operations teams, and accountants",
    searchIntent: "Finzola AI invoice reading and expense capture features",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "AI OCR", value: "GST & UAE VAT" },
      { label: "Checks", value: "Duplicates & Age" },
      { label: "Payees", value: "Vendors or UPI" },
    ],
    overviewParagraphs: [
      "The new-expense workflow starts by uploading the supplier invoice. Finzola runs text recognition plus AI extraction to populate vendor, invoice number, invoice date, tax breakdown, and every line item.",
      "Built-in validations catch duplicates, overly old invoices, and missing required fields before anything reaches an approver.",
    ],
    capabilitiesTitle: "Capture Capabilities",
    capabilities: [
      "Reads Indian GST and UAE VAT invoices, including scanned and rotated files.",
      "Cross-checks numeric invoice total against amount written in words.",
      "Applies Indian TDS section & rate calculations directly at entry.",
      "Supports registered vendors, custom UPI payees, Petty Cash, and Vendor Payment pools.",
    ],
    controlsParagraphs: [
      "Makers cannot select themselves as approver, and a dedicated review screen confirms every detail prior to submission.",
    ],
    walkthroughSteps: [
      { step: "Upload Document", detail: "Drop PDF, JPG, JPEG, or PNG invoice." },
      { step: "Verify AI Output", detail: "Review highlighted extracted fields." },
      { step: "Set Tax & Pool", detail: "Pick TDS section and Petty Cash vs. Vendor pool." },
      { step: "Route & Confirm", detail: "Choose approver and confirm on review screen." },
    ],
    faqs: [
      {
        question: "Can Finzola read rotated or scanned invoices?",
        answer: "Yes. Finzola's OCR and AI extraction handle scanned and rotated Indian GST and UAE VAT invoices.",
      },
    ],
    relatedSlugs: ["/capture/ai-invoice-reading", "/capture/indian-gst-invoice-ocr", "/capture/uae-vat-invoice-ocr", "/capture/duplicate-invoice-checks"],
    visualKind: "capture",
  },
  {
    slug: "/capture/ai-invoice-reading",
    title: "AI Invoice Reading",
    eyebrow: "OCR + AI Extraction",
    h1: "Turn Uploaded Invoices Into Structured Expense Forms in Seconds",
    lead: "Combine text recognition with AI extraction to capture vendor, invoice number, date, tax, and line items automatically.",
    targetAudience: "Makers and finance data entry teams",
    searchIntent: "How AI invoice reading works in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Pipeline", value: "OCR + AI" },
      { label: "Speed", value: "Seconds" },
      { label: "Verification", value: "Total vs. Words" },
    ],
    overviewParagraphs: [
      "Manual invoice typing introduces typos in invoice numbers, dates, and tax figures. Finzola highlights fields populated automatically from the invoice so Makers review rather than type.",
    ],
    capabilitiesTitle: "Extracted Fields",
    capabilities: [
      "Vendor name and tax identifiers.",
      "Invoice number and invoice date.",
      "Subtotal, GST/VAT tax, gross total, and line items.",
      "Automated cross-check against amount written in words.",
    ],
    controlsParagraphs: [
      "Companies decide in Settings whether expenses whose AI-read values were edited by hand still qualify for auto-approval.",
    ],
    walkthroughSteps: [
      { step: "Upload File", detail: "Attach PDF or image invoice." },
      { step: "Run Extraction", detail: "OCR + AI populates the new-expense form." },
      { step: "Inspect Highlights", detail: "Verify highlighted AI-read fields." },
      { step: "Proceed to Review", detail: "Confirm accuracy before submission." },
    ],
    faqs: [
      {
        question: "Does Finzola show which fields came from the AI reader?",
        answer: "Yes. Highlighted fields indicate values read directly from the invoice.",
      },
    ],
    relatedSlugs: ["/capture/scanned-and-rotated-invoice-handling", "/capture/amount-in-words-cross-check", "/approvals/manual-edits-policy"],
    visualKind: "capture",
  },
  {
    slug: "/capture/indian-gst-invoice-ocr",
    title: "Indian GST Invoice OCR",
    eyebrow: "India Capture",
    h1: "AI Extraction Tuned for Indian GST Tax Invoices",
    lead: "Read supplier names, GST numbers, invoice numbers, CGST/SGST/IGST figures, and line items straight from Indian invoices.",
    targetAudience: "Indian finance and procurement teams",
    searchIntent: "Extract Indian GST invoice fields with AI",
    sourceRef: "Finzola Product Overview PDF pp. 5, 8",
    keyFacts: [
      { label: "Region", value: "India" },
      { label: "Tax Carried", value: "GST Details" },
      { label: "TDS Ready", value: "15 Sections" },
    ],
    overviewParagraphs: [
      "Indian B2B invoices vary widely across transport bills, SaaS receipts, and contractor invoices. Finzola reads GST invoice structures cleanly and carries GST details all the way through approvals, payments, and exports.",
    ],
    capabilitiesTitle: "GST Capture Highlights",
    capabilities: [
      "Extracts vendor name, invoice number, invoice date, and GST figures.",
      "Pairs with TDS section selection (such as 194C, 194J, 194I) right on the form.",
      "Carries GST details through approvals, payment queue, and Excel exports.",
    ],
    controlsParagraphs: [
      "Registered India vendors on file also store GSTIN, PAN, TAN, IFSC, and UPI ID.",
    ],
    walkthroughSteps: [
      { step: "Upload GST Invoice", detail: "Drop Indian supplier PDF or scan." },
      { step: "Check Extracted Values", detail: "Verify invoice no., date, and GST totals." },
      { step: "Select TDS Section", detail: "Apply e.g. 194C @ 2% if applicable." },
      { step: "Submit", detail: "Route with full GST metadata intact." },
    ],
    faqs: [
      {
        question: "Do GST details stay attached after submission?",
        answer: "Yes. GST details carry through approvals, payments, and exports.",
      },
    ],
    relatedSlugs: ["/tax/indian-gst-invoice-handling", "/vendors/india-gst-ready-vendors", "/calculators/indian-gst-breakdown-calculator"],
    visualKind: "capture",
  },
  {
    slug: "/capture/uae-vat-invoice-ocr",
    title: "UAE VAT Invoice OCR",
    eyebrow: "UAE Capture",
    h1: "AI Extraction Built for UAE VAT Invoices",
    lead: "Capture UAE supplier details, TRN context, VAT tax totals, AED amounts, and line items automatically from uploaded invoices.",
    targetAudience: "UAE finance teams and operations",
    searchIntent: "Extract UAE VAT invoice details with AI",
    sourceRef: "Finzola Product Overview PDF pp. 5, 8",
    keyFacts: [
      { label: "Region", value: "United Arab Emirates" },
      { label: "Currency", value: "AED & Multi-Currency" },
      { label: "Identifier", value: "TRN Ready" },
    ],
    overviewParagraphs: [
      "UAE tax invoices require accurate VAT breakdowns and TRN traceability. Finzola extracts UAE VAT invoice data directly into the expense form so finance teams avoid manual AED reconciliation.",
    ],
    capabilitiesTitle: "UAE Capture Highlights",
    capabilities: [
      "Reads English and scanned UAE VAT invoices cleanly.",
      "Extracts net amount, VAT tax, gross total, and line items.",
      "Links smoothly to UAE vendor records carrying TRN, IBAN, and SWIFT/BIC.",
    ],
    controlsParagraphs: [
      "Company-level base currency (AED) and duplicate checks apply identically across UAE entities.",
    ],
    walkthroughSteps: [
      { step: "Upload UAE Invoice", detail: "Upload tax invoice PDF or scan." },
      { step: "Inspect AED & VAT", detail: "Verify net, 5% VAT, and total." },
      { step: "Match UAE Vendor", detail: "Link vendor with TRN and IBAN on file." },
      { step: "Route Approval", detail: "Send to UAE entity approver." },
    ],
    faqs: [
      {
        question: "Does Finzola support UAE TRN and IBAN alongside VAT invoice capture?",
        answer: "Yes. UAE vendors store TRN, IBAN, SWIFT/BIC, and account holder details natively.",
      },
    ],
    relatedSlugs: ["/tax/uae-vat-and-trn-compliance", "/vendors/uae-vat-ready-vendors", "/calculators/uae-5-vat-calculator"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/capture/scanned-and-rotated-invoice-handling",
    title: "Scanned & Rotated Invoice Handling",
    eyebrow: "Real-World Documents",
    h1: "Read Scanned, Mobile-Photographed & Rotated Invoices",
    lead: "Field expenses rarely arrive as perfect digital PDFs. Finzola's OCR + AI pipeline handles scanned and rotated documents smoothly.",
    targetAudience: "Field staff, branch operations, and petty cash submitters",
    searchIntent: "OCR for scanned and rotated vendor invoices",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Inputs", value: "Scans & Photos" },
      { label: "Orientation", value: "Rotated Supported" },
      { label: "Files", value: "PDF, JPG, JPEG, PNG" },
    ],
    overviewParagraphs: [
      "Logistics receipts, local vendor bills, and branch petty cash slips often arrive tilted or scanned. Finzola normalizes and reads them before filling the form.",
    ],
    capabilitiesTitle: "Handling Imperfect Scans",
    capabilities: [
      "Extracts text from rotated or skewed scans.",
      "Supports camera photos (.jpg, .jpeg, .png) alongside .pdf files.",
      "Highlights extracted fields for quick visual confirmation.",
    ],
    controlsParagraphs: [
      "The original uploaded scan remains attached to the expense record for approvers and auditors.",
    ],
    walkthroughSteps: [
      { step: "Snap or Scan", detail: "Upload rotated PDF or mobile photo." },
      { step: "AI Parses Text", detail: "OCR reads vendor, invoice no., and amounts." },
      { step: "Verify Highlights", detail: "Check highlighted fields beside document preview." },
      { step: "Submit Cleanly", detail: "Attach scan permanently to expense trail." },
    ],
    faqs: [
      {
        question: "What file extensions are accepted for invoice uploads?",
        answer: "Finzola accepts .pdf, .jpg, .jpeg, and .png invoice files.",
      },
    ],
    relatedSlugs: ["/capture/ai-invoice-reading", "/capture/supported-invoice-file-formats", "/platform/installable-pwa-and-multi-device-experience"],
    visualKind: "capture",
  },
  {
    slug: "/capture/line-item-extraction",
    title: "Line-Item Extraction",
    eyebrow: "Detailed Capture",
    h1: "Capture Every Line Item and the Header Total",
    lead: "Automatically populate itemized quantities, descriptions, tax amounts, and subtotals straight from multi-line vendor invoices.",
    targetAudience: "Procurement teams and reviewers",
    searchIntent: "Invoice line item extraction in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3, 5-6",
    keyFacts: [
      { label: "Granularity", value: "Each Line Item" },
      { label: "Visible In", value: "Capture & Approval" },
      { label: "Verification", value: "Sum & Words Check" },
    ],
    overviewParagraphs: [
      "Approvers need to see what was bought, rather than a lump sum. Finzola extracts each line item on the invoice and displays line items right on the single-screen approval view.",
    ],
    capabilitiesTitle: "Line-Item Benefits",
    capabilities: [
      "Automatic extraction of itemized rows alongside header totals.",
      "Displayed cleanly inside the Approver review screen.",
      "Supports multi-item equipment, supplies, event, and software invoices.",
    ],
    controlsParagraphs: [
      "Line items stay attached to the expense record for full audit traceability.",
    ],
    walkthroughSteps: [
      { step: "Upload Multi-Line Bill", detail: "Drop itemized vendor invoice." },
      { step: "Review Extracted Lines", detail: "Inspect each extracted row." },
      { step: "Cross-Check Total", detail: "Confirm sum matches gross total." },
      { step: "Approve With Clarity", detail: "Approver reviews itemized breakdown." },
    ],
    faqs: [
      {
        question: "Can Approvers inspect extracted line items before approving?",
        answer: "Yes. Line items appear directly on the single-screen Expense Details approval view.",
      },
    ],
    relatedSlugs: ["/capture/ai-invoice-reading", "/approvals/reviewing-attached-invoices-and-line-items", "/capture/amount-in-words-cross-check"],
    visualKind: "capture",
  },
  {
    slug: "/capture/amount-in-words-cross-check",
    title: "Amount-In-Words Cross-Check",
    eyebrow: "Accuracy Guard",
    h1: "Cross-Check Numeric Totals Against Amount Written in Words",
    lead: "Catch OCR ambiguity or invoice printing discrepancies early by cross-verifying the figure total against the words line.",
    targetAudience: "Makers and finance reviewers",
    searchIntent: "Cross check invoice total against amount in words",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Check", value: "Digits vs. Words" },
      { label: "Timing", value: "At Invoice Entry" },
      { label: "Goal", value: "Prevent Misreads" },
    ],
    overviewParagraphs: [
      "Smudged digits on scanned Indian or UAE invoices (like 3 vs. 8) are a classic source of billing errors. Finzola's AI extraction cross-checks the numeric total against the invoice's amount written in words.",
    ],
    capabilitiesTitle: "Why Words Cross-Checking Matters",
    capabilities: [
      "Catches faded decimals or blurred numerals on scans.",
      "Reduces manual correction loops between Makers and Finance.",
      "Improves confidence before TDS and net payable calculations run.",
    ],
    controlsParagraphs: [
      "Highlighted fields still invite Maker confirmation on the pre-submission review screen.",
    ],
    walkthroughSteps: [
      { step: "Read Digits", detail: "OCR parses numeric grand total." },
      { step: "Read Words", detail: "AI reads the written currency total line." },
      { step: "Cross-Check", detail: "Verify both agree before filling total." },
      { step: "Confirm on Form", detail: "Maker reviews highlighted amount." },
    ],
    faqs: [
      {
        question: "Why does Finzola cross-check total against words?",
        answer: "To catch OCR misreads on low-quality scans before an incorrect amount enters approvals or TDS calculations.",
      },
    ],
    relatedSlugs: ["/capture/ai-invoice-reading", "/capture/scanned-and-rotated-invoice-handling", "/capture/required-field-validation-before-review"],
    visualKind: "capture",
  },
  {
    slug: "/capture/vendor-and-invoice-metadata-auto-fill",
    title: "Vendor & Invoice Metadata Auto-Fill",
    eyebrow: "Form Automation",
    h1: "Auto-Fill Vendor, Invoice Number & Invoice Date",
    lead: "Eliminate manual typing of invoice identifiers like NL/24-25/0418 and supplier names across every submission.",
    targetAudience: "Makers",
    searchIntent: "Auto-fill vendor and invoice metadata in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Populated", value: "Vendor, No., Date" },
      { label: "UI Cue", value: "Highlighted Fields" },
      { label: "Next Check", value: "Duplicate & Age" },
    ],
    overviewParagraphs: [
      "Accurate invoice numbers and dates power both duplicate detection and maximum invoice age enforcement. Finzola reads them directly from the uploaded bill and highlights them clearly.",
    ],
    capabilitiesTitle: "Metadata Automated",
    capabilities: [
      "Vendor name matched or pre-filled from invoice header.",
      "Exact invoice number (e.g., NL/24-25/0418) extracted cleanly.",
      "Invoice date parsed to drive age-limit validation.",
    ],
    controlsParagraphs: [
      "Populated invoice numbers immediately trigger duplicate checks against active company submissions.",
    ],
    walkthroughSteps: [
      { step: "Upload Bill", detail: "Provide supplier invoice." },
      { step: "Auto-Fill Metadata", detail: "Vendor, invoice no., and date populate." },
      { step: "Run Built-In Checks", detail: "System verifies uniqueness and age." },
      { step: "Proceed", detail: "Select TDS and approver." },
    ],
    faqs: [
      {
        question: "What if the vendor on the invoice is not yet in the vendor master?",
        answer: "A new vendor from an invoice can be added during approval so the vendor list grows from real spend.",
      },
    ],
    relatedSlugs: ["/capture/duplicate-invoice-checks", "/capture/invoice-age-limits", "/vendors/creating-vendors-from-real-invoices"],
    visualKind: "capture",
  },
  {
    slug: "/capture/selecting-tds-section-and-rate-at-entry",
    title: "Selecting TDS Section & Rate At Entry",
    eyebrow: "Tax at Source",
    h1: "Apply the Right TDS Section & Rate Before Submission",
    lead: "Pick from Finzola's supported Indian TDS sections (such as 194C, 194J, 194I) right on the new-expense form.",
    targetAudience: "Makers and Indian finance teams",
    searchIntent: "How TDS section selection works on expense entry",
    sourceRef: "Finzola Product Overview PDF p. 5; finzola.com enums",
    keyFacts: [
      { label: "Sections", value: "15 Indian TDS Codes" },
      { label: "Example", value: "194C · 2%" },
      { label: "Output", value: "TDS & Net Payable" },
    ],
    overviewParagraphs: [
      "Leaving TDS classification until month-end creates rework. Finzola integrates TDS section selection directly into the new-expense form so Approvers and Finance see exact net payables immediately.",
    ],
    capabilitiesTitle: "TDS Entry Benefits",
    capabilities: [
      "Covers 15 legal Indian TDS sections including 194C, 194J, 194I, 194H, 194Q, and 195.",
      "Automatically computes TDS deduction and net payable amount.",
      "Carries TDS tags directly into Approver view, Finance payment search, and TDS challan tab.",
    ],
    controlsParagraphs: [
      "Finance can search the awaiting-payment queue by TDS section or TDS amount before settling payouts.",
    ],
    walkthroughSteps: [
      { step: "Open TDS Dropdown", detail: "Select applicable section (e.g., 194C · 2%)." },
      { step: "Review Computation", detail: "Inspect calculated TDS and net payable." },
      { step: "Submit for Approval", detail: "Approver sees gross, TDS, and net side by side." },
      { step: "Track to Challan", detail: "Finance logs deposit reference in TDS tab." },
    ],
    faqs: [
      {
        question: "Which TDS sections are supported in Finzola?",
        answer: "Finzola includes Sections 192, 192A, 194, 194A, 194B, 194C, 194D, 194H, 194I, 194IA, 194J, 194O, 194Q, 194R, and 195.",
      },
    ],
    relatedSlugs: ["/capture/automatic-tds-and-net-payable-math", "/tax", "/calculators/tds-and-net-payable-calculator"],
    visualKind: "tds",
  },
  {
    slug: "/capture/automatic-tds-and-net-payable-math",
    title: "Automatic TDS & Net Payable Math",
    eyebrow: "Tax Calculation",
    h1: "Instant Gross, TDS & Net Payable Breakdown",
    lead: "Verify the exact vendor payout and tax withheld at every step, matching Finzola's approval screen to the paisa.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "How Finzola calculates TDS amount and net payable",
    sourceRef: "Finzola Product Overview PDF pp. 5-6",
    keyFacts: [
      { label: "Sample Gross", value: "₹ 1,18,000.00" },
      { label: "TDS 194C @ 2%", value: "− ₹ 2,000.00" },
      { label: "Net Payable", value: "₹ 1,16,000.00" },
    ],
    overviewParagraphs: [
      "Using the exact example from Finzola's Product Overview (p. 6): an invoice of ₹1,18,000.00 gross (₹1,00,000.00 taxable base + 18% GST) under Section 194C at 2% yields ₹2,000.00 TDS and ₹1,16,000.00 net payable to the vendor.",
    ],
    capabilitiesTitle: "Calculation Precision",
    capabilities: [
      "Deducts TDS rate on taxable base without miscalculating on GST.",
      "Displays gross amount, TDS deduction, and net payable clearly on approvals.",
      "Uses net payable to verify fund pool sufficiency while routing TDS to the challan queue.",
    ],
    controlsParagraphs: [
      "Consistent server calculation avoids spreadsheet rounding mismatches between submission and bank payout.",
    ],
    walkthroughSteps: [
      { step: "Read Invoice Total", detail: "Capture ₹1,18,000.00 gross total." },
      { step: "Apply 194C @ 2%", detail: "Compute ₹2,000.00 TDS on ₹1,00,000 base." },
      { step: "Display Net Payable", detail: "Show ₹1,16,000.00 net payable to vendor." },
      { step: "Log Challan Later", detail: "Track ₹2,000.00 in Finance TDS tab." },
    ],
    faqs: [
      {
        question: "Can I test TDS and net payable numbers interactively?",
        answer: "Yes, open Finzola's interactive TDS & Net Payable Calculator anytime.",
      },
    ],
    relatedSlugs: ["/calculators/tds-and-net-payable-calculator", "/capture/selecting-tds-section-and-rate-at-entry", "/tax/indian-tds-workflow-overview"],
    visualKind: "approval",
  },
  {
    slug: "/capture/carrying-gst-details-through-workflow",
    title: "Carrying GST Details Through Workflow",
    eyebrow: "Tax Continuity",
    h1: "GST Details Flow Easily From Entry to Excel Export",
    lead: "Keep invoice tax attributes attached across approvals, payments, and exports without re-entering GST breakdowns.",
    targetAudience: "Indian accounting and audit teams",
    searchIntent: "How GST data flows through Finzola",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Captured", value: "At Invoice Upload" },
      { label: "Preserved In", value: "Approvals & Payments" },
      { label: "Exported", value: "Excel Workbooks" },
    ],
    overviewParagraphs: [
      "When GST details are captured at entry, they stay linked to the expense throughout its lifecycle, eliminating manual lookup when preparing monthly GST input credit packs.",
    ],
    capabilitiesTitle: "End-to-End GST Continuity",
    capabilities: [
      "Captured automatically via Indian GST invoice OCR.",
      "Visible to Approvers and Finance during verification.",
      "Included cleanly inside role-formatted Excel exports.",
    ],
    controlsParagraphs: [
      "Paired with India GST-ready vendor masters storing each vendor's verified GSTIN.",
    ],
    walkthroughSteps: [
      { step: "Capture GST", detail: "AI reads GST lines from invoice." },
      { step: "Link Vendor GSTIN", detail: "Associate registered vendor tax ID." },
      { step: "Approve & Pay", detail: "GST metadata rides along untouched." },
      { step: "Export Workbook", detail: "Pull GST-ready records in Excel." },
    ],
    faqs: [
      {
        question: "Are GST numbers validated on vendor onboarding?",
        answer: "Yes, entering a GST number in India vendor setup lets Finzola fetch registered business details automatically.",
      },
    ],
    relatedSlugs: ["/tax/indian-gst-invoice-handling", "/vendors/automatic-gstin-business-fetch", "/insights/role-formatted-excel-exports"],
    visualKind: "capture",
  },
  {
    slug: "/capture/duplicate-invoice-checks",
    title: "Duplicate Invoice Checks",
    eyebrow: "Built-In Check",
    h1: "Stop Duplicate Bills Before They Are Submitted Twice",
    lead: "Finzola flags invoices already submitted so the same supplier bill is never paid twice, while ignoring previously rejected attempts.",
    targetAudience: "Makers, Approvers, Finance, and auditors",
    searchIntent: "Duplicate invoice detection in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 13",
    keyFacts: [
      { label: "Check Timing", value: "Before Creation" },
      { label: "Rejected Bills", value: "Ignored Safely" },
      { label: "Enforcement", value: "Database Guarded" },
    ],
    overviewParagraphs: [
      "Duplicate vendor payouts often happen when two staff members upload the same PDF or a vendor re-sends an invoice. Finzola checks invoice identifiers automatically before a second expense is created.",
      "Crucially, previously rejected expenses are ignored by the duplicate check so Makers can legitimately correct and resubmit a rejected invoice.",
    ],
    capabilitiesTitle: "Duplicate Guard Behavior",
    capabilities: [
      "Flags matching invoices already active or paid in the company.",
      "Ignores rejected expenses so clean resubmission stays frictionless.",
      "Enforced at backend/database level to protect against double payouts.",
    ],
    controlsParagraphs: [
      "Duplicate protection is listed as a core Security & Reliability control across the entire platform.",
    ],
    walkthroughSteps: [
      { step: "Extract Invoice No.", detail: "AI reads supplier and invoice number." },
      { step: "Check Active Records", detail: "Scan non-rejected expenses in the company." },
      { step: "Flag Match", detail: "Alert Maker before second expense is created." },
      { step: "Allow Rejected Fix", detail: "Permit clean resubmission if prior attempt was rejected." },
    ],
    faqs: [
      {
        question: "What happens if an expense was rejected, can I upload that invoice again?",
        answer: "Yes. Finzola explicitly ignores rejected expenses during duplicate checking so corrected resubmissions succeed.",
      },
    ],
    relatedSlugs: ["/trust-and-security/duplicate-invoice-protection", "/capture/vendor-and-invoice-metadata-auto-fill", "/approvals/rejection-notification-and-correction-loop"],
    visualKind: "security",
  },
  {
    slug: "/capture/resubmitting-rejected-expenses-cleanly",
    title: "Resubmitting Rejected Expenses Cleanly",
    eyebrow: "Duplicate Exception",
    h1: "Fix Rejected Submissions Without False Duplicate Blocks",
    lead: "Because Finzola excludes rejected expenses from duplicate checks, Makers can fix issues noted by Approvers or Finance and resubmit right away.",
    targetAudience: "Makers",
    searchIntent: "How to resubmit a rejected invoice in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5-7",
    keyFacts: [
      { label: "Reason Provided", value: "Emailed to Maker" },
      { label: "Duplicate Rule", value: "Rejected Ignored" },
      { label: "Who Rejects", value: "Approver or Finance" },
    ],
    overviewParagraphs: [
      "Both Approvers and Finance can reject an expense, and both must enter a reason that gets emailed straight to the Maker.",
      "When the Maker uploads the corrected invoice or updates the tax code, Finzola ignores the earlier rejected entry rather than locking the invoice number permanently.",
    ],
    capabilitiesTitle: "Resubmission Workflow",
    capabilities: [
      "Required rejection reason gives Makers exact correction instructions.",
      "Rejected records remain preserved in history without blocking resubmission.",
      "Full audit trail distinguishes rejected attempts from active approvals.",
    ],
    controlsParagraphs: [
      "Once resubmitted, the new expense re-runs all age, validation, and spend-limit checks cleanly.",
    ],
    walkthroughSteps: [
      { step: "Read Rejection Email", detail: "Review reason from Approver or Finance." },
      { step: "Open New Expense", detail: "Re-upload invoice or correct TDS/pool." },
      { step: "Pass Duplicate Check", detail: "System ignores the rejected prior record." },
      { step: "Route Again", detail: "Submit to Approver for clean review." },
    ],
    faqs: [
      {
        question: "Who receives notification when an expense is rejected?",
        answer: "Both the Maker and Org Admin receive notification updates with the rejection reason.",
      },
    ],
    relatedSlugs: ["/approvals/required-rejection-reasons", "/capture/duplicate-invoice-checks", "/notifications/rejection-alerts-with-written-reasons"],
    visualKind: "capture",
  },
  {
    slug: "/capture/invoice-age-limits",
    title: "Invoice Age Limits",
    eyebrow: "Policy Gate",
    h1: "Stop Invoices Older Than Your Platform Age Limit",
    lead: "Enforce a maximum invoice age platform-wide so stale or forgotten bills cannot enter regular approval queues unchecked.",
    targetAudience: "Super Admins, Org Admins, and Finance",
    searchIntent: "Maximum invoice age limit rule in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 11",
    keyFacts: [
      { label: "Configured By", value: "Super Admin Global Default" },
      { label: "Checked At", value: "Expense Entry" },
      { label: "Action", value: "Stops Stale Invoices" },
    ],
    overviewParagraphs: [
      "Late invoices disrupt monthly closes and tax credit windows. Finzola lets Super Admins define a global maximum invoice age allowed across the platform.",
      "When a Maker uploads an invoice whose date exceeds that limit, Finzola stops submission automatically.",
    ],
    capabilitiesTitle: "Age Limit Controls",
    capabilities: [
      "Reads invoice date accurately via AI extraction.",
      "Compares invoice age against platform-wide maximum age rule.",
      "Blocks submission before entering approval queues.",
    ],
    controlsParagraphs: [
      "Global defaults are managed in Super Admin Settings so every entity enforces consistent hygiene.",
    ],
    walkthroughSteps: [
      { step: "Set Max Age", detail: "Super Admin defines maximum invoice age in Global Defaults." },
      { step: "Upload Invoice", detail: "OCR reads invoice date on entry." },
      { step: "Evaluate Age", detail: "System checks days elapsed since invoice date." },
      { step: "Stop or Allow", detail: "Invoices older than limit are stopped prior to review." },
    ],
    faqs: [
      {
        question: "Where is the maximum invoice age limit configured?",
        answer: "In the Super Admin console under Global Defaults, applied platform-wide.",
      },
    ],
    relatedSlugs: ["/integrations/global-defaults-petty-cash-and-max-invoice-age", "/calculators/invoice-age-and-overdue-calculator", "/capture/required-field-validation-before-review"],
    visualKind: "capture",
  },
  {
    slug: "/capture/required-field-validation-before-review",
    title: "Required Field Validation Before Review",
    eyebrow: "Submission Hygiene",
    h1: "Validate Every Required Field Before an Expense Reaches Review",
    lead: "Guarantee complete vendor, invoice, tax, pool, and approver selections before submitting so Approvers never waste time chasing missing info.",
    targetAudience: "Makers and Approvers",
    searchIntent: "Required fields on Finzola expense submission",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Gate", value: "Pre-Review" },
      { label: "Checked", value: "Invoice, Pool, Approver" },
      { label: "UI", value: "Review Screen" },
    ],
    overviewParagraphs: [
      "Approvers expect complete packages. Finzola validates required fields, vendor/payee, invoice number and date, amounts, payment pool, and approver assignment, before advancing to the confirmation review screen.",
    ],
    capabilitiesTitle: "Validated Fields",
    capabilities: [
      "Attached invoice document and valid invoice date/number.",
      "Registered vendor or valid custom UPI payee.",
      "Payment pool selection (Petty cash vs. Vendor payments).",
      "Approver selection (or Finance user if auto-approved).",
    ],
    controlsParagraphs: [
      "Server-side validation backs client checks so incomplete records can never be written.",
    ],
    walkthroughSteps: [
      { step: "Fill/Verify AI Fields", detail: "Confirm vendor, invoice no., date, and total." },
      { step: "Pick Tax & Pool", detail: "Select TDS section and payment pool." },
      { step: "Assign Next Step", detail: "Choose Approver (never yourself)." },
      { step: "Confirm Review", detail: "Verify summary screen and submit." },
    ],
    faqs: [
      {
        question: "Does Finzola show a confirmation step before final submission?",
        answer: "Yes. A dedicated review screen confirms every field before submitting.",
      },
    ],
    relatedSlugs: ["/capture/pre-submission-review-screen", "/capture/picking-an-approver-never-yourself"],
    visualKind: "capture",
  },
  {
    slug: "/capture/selecting-registered-vendors",
    title: "Selecting Registered Vendors",
    eyebrow: "Payee Routing",
    h1: "Pay Registered Vendors With Bank & Tax Details Already Verified",
    lead: "Link expenses directly to company vendor records storing GSTIN/TRN, bank account/IBAN, and agreements on file.",
    targetAudience: "Makers and Finance",
    searchIntent: "Paying registered vendors in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 8",
    keyFacts: [
      { label: "Master", value: "Per Company" },
      { label: "India", value: "Account, IFSC, UPI" },
      { label: "UAE", value: "TRN, IBAN, SWIFT" },
    ],
    overviewParagraphs: [
      "Selecting a registered vendor ensures Finance never has to ask where to wire funds and keeps vendor spending totals accurate in Insights.",
    ],
    capabilitiesTitle: "Registered Vendor Benefits",
    capabilities: [
      "Bank details, IFSC or IBAN/SWIFT, and tax IDs already verified on file.",
      "Uploaded vendor agreements accessible during payment review.",
      "Accurate grouping in Vendor Spending Totals reports.",
    ],
    controlsParagraphs: [
      "Only active vendors in the current company appear for selection, keeping the list clean over time.",
    ],
    walkthroughSteps: [
      { step: "Upload Invoice", detail: "AI reads vendor name." },
      { step: "Match Vendor Record", detail: "Select existing active vendor." },
      { step: "Verify Pool", detail: "Pick Vendor payments or Petty cash." },
      { step: "Settle Fast", detail: "Finance pays directly to verified bank details." },
    ],
    faqs: [
      {
        question: "What if the supplier isn't registered yet?",
        answer: "A new vendor from the invoice can be added during approval, or Makers can use a custom UPI payee for one-off payouts.",
      },
    ],
    relatedSlugs: ["/vendors", "/capture/custom-payees-with-upi", "/vendors/creating-vendors-from-real-invoices"],
    visualKind: "vendor-in",
  },
  {
    slug: "/capture/custom-payees-with-upi",
    title: "Custom Payees With UPI",
    eyebrow: "One-Off Payments",
    h1: "Pay One-Off Custom Payees via UPI ID Without Bloating Your Vendor Master",
    lead: "Handle ad-hoc local services, deliveries, or petty expenses cleanly by supplying a custom payee and UPI ID right at submission.",
    targetAudience: "Makers and Finance in India",
    searchIntent: "Custom payee UPI ID payments in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Use Case", value: "One-Off Payouts" },
      { label: "Method", value: "UPI ID" },
      { label: "Vendor Master", value: "Stays Clean" },
    ],
    overviewParagraphs: [
      "Adding every one-time courier, repair technician, or local supplier to the permanent vendor master clutters tax and procurement reports. Finzola lets Makers specify a custom payee with a UPI ID for one-off payments.",
    ],
    capabilitiesTitle: "Custom Payee Advantages",
    capabilities: [
      "Capture payee name and UPI ID directly on the expense form.",
      "Ideal for one-off petty cash or ad-hoc local bills.",
      "Keeps permanent vendor master clean for recurring suppliers.",
    ],
    controlsParagraphs: [
      "Custom payee expenses still undergo full duplicate checks, approval routing, and payment proof capture.",
    ],
    walkthroughSteps: [
      { step: "Choose Custom Payee", detail: "Select one-off payee option on /expenses/new." },
      { step: "Enter UPI ID", detail: "Provide payee UPI identifier." },
      { step: "Approve", detail: "Routes normally via spend limits or Approver." },
      { step: "Pay & Attach Proof", detail: "Finance settles via UPI and uploads screenshot." },
    ],
    faqs: [
      {
        question: "Does Finance still attach payment proof for custom UPI payouts?",
        answer: "Yes. Every paid expense in Finzola carries a transaction reference and proof screenshot or receipt.",
      },
    ],
    relatedSlugs: ["/capture/selecting-registered-vendors", "/payments/settling-one-off-custom-upi-payments", "/payments/petty-cash-monthly-pool"],
    visualKind: "capture",
  },
  {
    slug: "/capture/choosing-petty-cash-vs-vendor-payment-pool",
    title: "Choosing Petty Cash Vs. Vendor Payment Pool",
    eyebrow: "Fund Allocation",
    h1: "Route Every Expense to Petty Cash or Vendor Payments at Entry",
    lead: "Tag each expense to the right fund pool upfront so personal spend limits, approvals, and pool balances evaluate accurately.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "Petty cash vs vendor payment pool selection in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 4-5, 7",
    keyFacts: [
      { label: "Pool 1", value: "Petty Cash (Monthly)" },
      { label: "Pool 2", value: "Vendor Payments" },
      { label: "Checks", value: "At Approval & Payment" },
    ],
    overviewParagraphs: [
      "Finzola maintains two separate fund pools per company: Petty Cash (governed by a monthly limit) and Vendor Payments (governed by a company limit). Selecting the right pool at capture ensures spend limits and pool guardrails apply accurately.",
    ],
    capabilitiesTitle: "Pool Selection Impact",
    capabilities: [
      "Checks the user's corresponding personal spend limit (Petty Cash vs. Vendor).",
      "Validates pool balance before auto-approval and before payment.",
      "Keeps small everyday spend separated from supplier invoice budgets.",
    ],
    controlsParagraphs: [
      "Approvals and payments exceeding available Vendor Payment balance are blocked with clear messaging showing what remains.",
    ],
    walkthroughSteps: [
      { step: "Classify Spend", detail: "Decide if bill is everyday petty cash or supplier invoice." },
      { step: "Pick Pool", detail: "Select Petty cash or Vendor payment on form." },
      { step: "Verify Limit", detail: "System checks personal limit and pool balance." },
      { step: "Pay From Pool", detail: "Finance settles against the chosen pool." },
    ],
    faqs: [
      {
        question: "What happens if the Petty Cash pool runs low mid-month?",
        answer: "Finance or an Approver can raise a petty cash top-up request with amount and reason for Super Admin review.",
      },
    ],
    relatedSlugs: ["/payments/petty-cash-monthly-pool", "/payments/vendor-payments-pool", "/roles/personal-spend-limits"],
    visualKind: "payment",
  },
  {
    slug: "/capture/picking-an-approver-never-yourself",
    title: "Picking An Approver (Never Yourself)",
    eyebrow: "Maker-Checker Control",
    h1: "Makers Pick Their Approver, Never Themselves",
    lead: "Enforce clean separation of duties right on the submission form by excluding the submitter from approver choices.",
    targetAudience: "Makers, Org Admins, and auditors",
    searchIntent: "How Finzola prevents makers from selecting themselves as approver",
    sourceRef: "Finzola Product Overview PDF pp. 5-6",
    keyFacts: [
      { label: "Rule", value: "Maker != Approver" },
      { label: "UI + Server", value: "Double Enforced" },
      { label: "Exception", value: "Auto-Approval Policy" },
    ],
    overviewParagraphs: [
      "Even when a person holds both Maker and Approver rights inside a company, Finzola prevents them from selecting themselves to approve their own expense.",
    ],
    capabilitiesTitle: "Separation of Duties",
    capabilities: [
      "Approver dropdown excludes the current Maker.",
      "Server enforces self-approval blocks on every backend mutation.",
      "Another Approver or Org Admin must review expenses exceeding auto-approval limits.",
    ],
    controlsParagraphs: [
      "Combined with the optional Super Admin rule requiring approval for all Org Admin expenses, maker-checker governance holds at every tier.",
    ],
    walkthroughSteps: [
      { step: "Enter Expense", detail: "Upload invoice and complete fields." },
      { step: "Open Approver List", detail: "View authorized company approvers (excluding self)." },
      { step: "Select Reviewer", detail: "Pick manager or controller." },
      { step: "Submit", detail: "Server confirms submitter != approver." },
    ],
    faqs: [
      {
        question: "If I am both Maker and Approver, can I approve my own bill?",
        answer: "No. Another approver or an Org Admin must approve your submissions; this is enforced on the server.",
      },
    ],
    relatedSlugs: ["/approvals/no-self-approval-rule", "/approvals/org-admin-approval-toggle", "/roles/approver-role"],
    visualKind: "approval",
  },
  {
    slug: "/capture/auto-approved-direct-to-finance-routing",
    title: "Auto-Approved Direct-To-Finance Routing",
    eyebrow: "Fast-Track Flow",
    h1: "Route Qualifying Within-Limit Expenses Straight to Finance",
    lead: "Skip unnecessary approval queues for routine spend inside personal limits and available fund balances.",
    targetAudience: "Makers, Finance, and Org Admins",
    searchIntent: "Auto-approved expense routing straight to finance in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 3-6",
    keyFacts: [
      { label: "Condition 1", value: "Inside Spend Limit" },
      { label: "Condition 2", value: "Pool Balance OK" },
      { label: "Destination", value: "Assigned Finance User" },
    ],
    overviewParagraphs: [
      "Small routine expenses should not wait days in manager queues. When an expense qualifies under the user's personal spend limit, pool balance, and company AI-edit policy, it auto-approves and routes straight to Finance.",
    ],
    capabilitiesTitle: "Direct Routing Criteria",
    capabilities: [
      "Amount falls within Maker's personal Petty Cash or Vendor Payment limit.",
      "Target fund pool holds adequate remaining balance.",
      "Passes company rule on whether manually edited AI values allow auto-approval.",
    ],
    controlsParagraphs: [
      "Finance, Org Admin, and the Maker still receive standard notification updates, and Finance can still reject invalid bills before payment.",
    ],
    walkthroughSteps: [
      { step: "Submit Routine Bill", detail: "Upload invoice within spend limit." },
      { step: "Pass Policy Checks", detail: "Server validates limit, pool, and edit policy." },
      { step: "Auto-Approve", detail: "Skip manual approval step automatically." },
      { step: "Land in Finance Queue", detail: "Finance settles and attaches proof." },
    ],
    faqs: [
      {
        question: "Can Finance still stop an auto-approved expense if the invoice is invalid?",
        answer: "Yes. Finance can reject any approved or auto-approved expense with a reason before payment.",
      },
    ],
    relatedSlugs: ["/approvals/auto-approval-within-limits", "/roles/personal-spend-limits", "/payments/rejecting-approved-expenses-before-payment"],
    visualKind: "approval",
  },
  {
    slug: "/capture/pre-submission-review-screen",
    title: "Pre-Submission Review Screen",
    eyebrow: "Final Verification",
    h1: "Confirm Every Extracted Field & Calculation Before Submitting",
    lead: "A dedicated review screen lets Makers double-check vendor, invoice number, TDS deduction, pool, and approver prior to routing.",
    targetAudience: "Makers",
    searchIntent: "Finzola expense review screen before submit",
    sourceRef: "Finzola Product Overview PDF p. 5",
    keyFacts: [
      { label: "Button", value: "Review -> Submit" },
      { label: "Purpose", value: "Zero-Typo Gate" },
      { label: "Audited", value: "Clean First Entry" },
    ],
    overviewParagraphs: [
      "Rather than firing off an incomplete draft on a stray click, Finzola's new-expense workflow ends with a structured Review screen summarizing every captured detail.",
    ],
    capabilitiesTitle: "What Makers Confirm on Review",
    capabilities: [
      "Vendor/payee name and invoice number/date.",
      "Gross amount, TDS section/amount, and net payable.",
      "Selected fund pool (Petty Cash vs. Vendor Payments).",
      "Assigned Approver or Finance destination.",
    ],
    controlsParagraphs: [
      "Confirming on the review screen commits the validated record and triggers notifications to the Approver and Org Admin.",
    ],
    walkthroughSteps: [
      { step: "Complete Form", detail: "Verify AI-highlighted inputs." },
      { step: "Click Review", detail: "Inspect unified summary screen." },
      { step: "Spot Any Gap", detail: "Edit before submission if needed." },
      { step: "Confirm Submit", detail: "Dispatch into approval or finance queue." },
    ],
    faqs: [
      {
        question: "Why have a Review screen if AI already filled the form?",
        answer: "Human verification on highlighted AI fields plus tax/pool confirmation dramatically cuts downstream rejections.",
      },
    ],
    relatedSlugs: ["/capture/ai-invoice-reading", "/capture/required-field-validation-before-review", "/approvals/single-screen-approval"],
    visualKind: "capture",
  },
  {
    slug: "/capture/supported-invoice-file-formats",
    title: "Supported Invoice File Formats",
    eyebrow: "File Ingestion",
    h1: "Upload PDFs, Scans & Mobile Images Easily",
    lead: "Finzola accepts PDF, JPG, JPEG, and PNG invoice files across desktop browsers and mobile PWA uploads.",
    targetAudience: "Makers and field staff",
    searchIntent: "What invoice file types Finzola supports",
    sourceRef: "finzola.com bundle (.pdf,.jpg,.jpeg,.png); PDF p. 5",
    keyFacts: [
      { label: "Documents", value: ".pdf" },
      { label: "Images", value: ".jpg, .jpeg, .png" },
      { label: "Storage", value: "Cloud File Storage" },
    ],
    overviewParagraphs: [
      "Suppliers send bills as digital PDFs, scanned PDFs, or mobile snapshots. Finzola accepts all standard document and image formats cleanly.",
    ],
    capabilitiesTitle: "Supported Formats",
    capabilities: [
      "Digital and scanned PDF tax invoices (.pdf).",
      "High-resolution smartphone photos and scans (.jpg, .jpeg, .png).",
      "Stored securely in configured cloud file storage alongside payment proof.",
    ],
    controlsParagraphs: [
      "Super Admins configure the cloud file storage integration from the central administration console.",
    ],
    walkthroughSteps: [
      { step: "Receive Invoice", detail: "Save supplier PDF or snap receipt photo." },
      { step: "Upload on /expenses/new", detail: "Select .pdf, .jpg, .jpeg, or .png file." },
      { step: "Run OCR + AI", detail: "Extract structured fields automatically." },
      { step: "Archive Permanently", detail: "Link file to expense record and approval view." },
    ],
    faqs: [
      {
        question: "Can Approvers and Finance open the uploaded invoice file directly?",
        answer: "Yes. The attached invoice link (e.g., invoice.pdf) appears directly on the Expense Details screen and payment confirmation emails.",
      },
    ],
    relatedSlugs: ["/capture/scanned-and-rotated-invoice-handling", "/integrations/smtp-and-cloud-storage", "/platform/expense-detail-record"],
    visualKind: "capture",
  },
  {
    slug: "/capture/expense-categories-list",
    title: "Expense Categories List",
    eyebrow: "Spend Classification",
    h1: "Nine Clean Expense Categories for Instant Reporting",
    lead: "Classify spend across Supplies, Equipment, Events, Marketing, Furniture, Travel, Software, Miscellaneous, and Other.",
    targetAudience: "Makers, Org Admins, and Finance",
    searchIntent: "Expense categories list in Finzola",
    sourceRef: "finzola.com verified category list; PDF p. 9",
    keyFacts: [
      { label: "Categories", value: "9 Verified Buckets" },
      { label: "Used In", value: "Dashboard & Analytics" },
      { label: "Scope", value: "Company & Platform" },
    ],
    overviewParagraphs: [
      "Clean spend analytics require consistent categories. Finzola organizes expenses across nine operational categories: Supplies, Equipment, Events, Marketing, Furniture, Travel, Software, Miscellaneous, and Other.",
    ],
    capabilitiesTitle: "Verified Category List",
    capabilities: [
      "Supplies, Equipment, and Furniture for physical operations and office setup.",
      "Events, Marketing, and Travel for commercial and team spend.",
      "Software, Miscellaneous, and Other for subscriptions and ad-hoc needs.",
    ],
    controlsParagraphs: [
      "Category totals populate both single-company dashboards and Super Admin cross-company analytics.",
    ],
    walkthroughSteps: [
      { step: "Pick Category", detail: "Assign category when creating expense." },
      { step: "Track Dashboard", detail: "View spend by category for any date range." },
      { step: "Compare Entities", detail: "Review category breakdown in Super Admin analytics." },
      { step: "Budget Smarter", detail: "Estimate allocations with Finzola's Category Calculator." },
    ],
    faqs: [
      {
        question: "Where do expense categories show up in reporting?",
        answer: "They appear in the live Role Dashboard ('Spend by category'), Super Admin Analytics, and Excel exports.",
      },
    ],
    relatedSlugs: ["/insights/spend-by-category-breakdown", "/calculators/category-spend-allocation-calculator", "/platform/role-shaped-dashboard"],
    visualKind: "calendar",
  },
  {
    slug: "/capture/marking-expenses-urgent-and-setting-reminders",
    title: "Marking Expenses Urgent & Setting Reminders",
    eyebrow: "Priority Handling",
    h1: "Flag Time-Critical Invoices & Track Reminder Countdowns",
    lead: "Mark urgent bills at submission or review so Approvers and Finance see countdown nudges and highlighted priority rows.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "Mark expense urgent and set reminders in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 7, 10",
    keyFacts: [
      { label: "Flag", value: "Urgent Marker" },
      { label: "Countdown", value: "Next Nudge Timer" },
      { label: "Queue UI", value: "Highlighted for Finance" },
    ],
    overviewParagraphs: [
      "Utility cutoffs, customs clearances, and time-sensitive vendor retainers cannot wait in a normal batch. Finzola lets users mark expenses urgent and configure reminder nudges.",
    ],
    capabilitiesTitle: "Urgency & Reminder Features",
    capabilities: [
      "Urgent flag highlights the expense inside the Finance payment queue.",
      "Live countdown timer shows exactly when the next reminder nudge goes out.",
      "Keeps critical payments visible without spamming unrelated items.",
    ],
    controlsParagraphs: [
      "Urgent items remain subject to the exact same self-approval and fund-pool balance protections as standard bills.",
    ],
    walkthroughSteps: [
      { step: "Mark Urgent", detail: "Toggle urgent flag and set reminder schedule." },
      { step: "Watch Countdown", detail: "See next nudge countdown on expense status." },
      { step: "Approver Acts", detail: "Approver prioritizes urgent review." },
      { step: "Finance Highlights", detail: "Urgent row stands out clearly in /finance queue." },
    ],
    faqs: [
      {
        question: "How does Finance spot urgent approved expenses?",
        answer: "Expenses marked urgent are visually highlighted directly inside the Finance payment queue.",
      },
    ],
    relatedSlugs: ["/notifications/urgency-flags-and-countdown-reminders", "/payments/urgent-expense-highlighting-in-queue", "/platform/finance-and-payment-queue"],
    visualKind: "digest",
  },
  {
    slug: "/capture/mobile-and-pwa-invoice-capture",
    title: "Mobile & PWA Invoice Capture",
    eyebrow: "Field Submission",
    h1: "Capture & Upload Invoices Directly From Phone or Tablet",
    lead: "Install Finzola onto any mobile home screen to photograph receipts and invoices on the move with automatic AI reading.",
    targetAudience: "Field staff, traveling sales, and branch managers",
    searchIntent: "Submit expense invoices from mobile PWA in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 13",
    keyFacts: [
      { label: "Devices", value: "Phones & Tablets" },
      { label: "Formats", value: "JPG, JPEG, PNG, PDF" },
      { label: "App Mode", value: "Installable PWA" },
    ],
    overviewParagraphs: [
      "Field receipts often go missing before staff return to their desks. Installing Finzola as a Progressive Web App lets Makers snap and upload bills right at point of purchase.",
    ],
    capabilitiesTitle: "Mobile Capture Highlights",
    capabilities: [
      "Works natively on phone browsers and installed home-screen PWA.",
      "AI extraction normalizes tilted or rotated smartphone photos.",
      "Responsive review screen and cleanly scrolling approval tables.",
    ],
    controlsParagraphs: [
      "Mobile submissions run through the identical duplicate, invoice age, and pool balance validations.",
    ],
    walkthroughSteps: [
      { step: "Open Finzola PWA", detail: "Launch installed app icon on phone." },
      { step: "Upload Receipt Photo", detail: "Select camera photo (.jpg/.png) or PDF." },
      { step: "Verify AI Fields", detail: "Confirm vendor, amount, and pool." },
      { step: "Submit Anywhere", detail: "Route cleanly to Approver or Finance." },
    ],
    faqs: [
      {
        question: "Do mobile photo uploads work with AI invoice reading?",
        answer: "Yes. OCR + AI extraction handles Indian GST and UAE VAT documents including scanned and rotated images.",
      },
    ],
    relatedSlugs: ["/capture/scanned-and-rotated-invoice-handling", "/trust-and-security/installable-pwa-app", "/platform/installable-pwa-and-multi-device-experience"],
    visualKind: "capture",
  },
];

export const CAPTURE_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("capture", t)
);
