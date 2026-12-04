import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/vendors",
    title: "Vendors",
    eyebrow: "06 / Vendor Management",
    h1: "One Vendor Master, Two Tax Systems",
    lead: "Store each vendor once per company with tax IDs, bank and UPI/IBAN details, contacts, and signed agreements, so payouts go to the right account.",
    layoutVariant: "hub",
    targetAudience: "Finance teams, Org Admins, and Approvers",
    searchIntent: "Finzola vendor management system overview",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Scope", value: "Per Company Master" },
      { label: "India", value: "GSTIN Auto-Fetch & UPI" },
      { label: "UAE", value: "TRN, IBAN, SWIFT/BIC" },
    ],
    overviewParagraphs: [
      "Duplicate or incomplete supplier profiles lead to failed bank wires and fractured spend reports. Finzola maintains one clean vendor master per company.",
      "Every vendor record holds regional tax IDs, payment details, billing address, contact person, active status, and uploaded vendor agreements.",
    ],
    capabilitiesTitle: "Vendor Master Highlights",
    capabilities: [
      "India GST-ready profiles with GSTIN auto-fetch, PAN, TAN, Account/IFSC, and UPI ID.",
      "UAE VAT-ready profiles with TRN, IBAN, SWIFT/BIC, account holder, and AED currencies.",
      "Upload vendor agreements on file for review alongside payment approvals.",
      "Create new vendors directly from real invoices during approval.",
    ],
    controlsParagraphs: [
      "Super Admins can view a cross-company vendor directory while keeping company-level masters strictly isolated for standard users.",
    ],
    walkthroughSteps: [
      { step: "Add or Fetch Vendor", detail: "Enter GSTIN in India or TRN/IBAN in UAE." },
      { step: "Upload Agreement", detail: "Attach signed supplier contract to record." },
      { step: "Capture Spend", detail: "Link invoices at submission or add during approval." },
      { step: "Review Totals", detail: "Analyze vendor spending totals in Insights." },
    ],
    faqs: [
      {
        question: "Can a new supplier be added without leaving the approval screen?",
        answer: "Yes. A new vendor appearing on an invoice can be added directly during approval.",
      },
    ],
    relatedSlugs: ["/vendors/india-gst-ready-vendors", "/vendors/uae-vat-ready-vendors", "/vendors/vendor-agreements-on-file", "/vendors/creating-vendors-from-real-invoices"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/one-vendor-master-per-company",
    title: "One Vendor Master Per Company",
    eyebrow: "Data Hygiene",
    h1: "Store Each Vendor Once Per Company for Accurate Payouts & Spend Grouping",
    lead: "Keep vendor records isolated per legal entity so bank accounts, tax IDs, and spend totals stay clean and unambiguous.",
    targetAudience: "Org Admins and Finance",
    searchIntent: "Per-company vendor master in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 8, 13",
    keyFacts: [
      { label: "Isolation", value: "Per Company" },
      { label: "Grouping", value: "Vendor Spend Totals" },
      { label: "Status", value: "Active / Inactive" },
    ],
    overviewParagraphs: [
      "Even when two group companies buy from the same supplier, invoicing, GSTIN/TRN billing entity, and bank settlement rules belong to each specific company.",
    ],
    capabilitiesTitle: "Why Per-Company Masters Work Best",
    capabilities: [
      "Maintains clean separation across Indian and UAE subsidiaries.",
      "Prevents misrouting payments into another entity's supplier account.",
      "Powers exact Vendor Spending Totals in Insights.",
    ],
    controlsParagraphs: [
      "Active status flags let Finance deactivate dormant vendors without breaking historical audit trails.",
    ],
    walkthroughSteps: [
      { step: "Switch Company", detail: "Select active company context." },
      { step: "Manage /vendors", detail: "Add or update suppliers specific to that entity." },
      { step: "Attach Docs", detail: "Store company-specific supplier agreements." },
      { step: "Group Spend", detail: "Review vendor totals cleanly in Insights." },
    ],
    faqs: [
      {
        question: "Can a Super Admin see vendors across all companies?",
        answer: "Yes. Super Admins have a cross-company vendor directory at /super-admin/vendors.",
      },
    ],
    relatedSlugs: ["/vendors/cross-company-vendor-directory", "/vendors/vendor-billing-address-contacts-and-active-status", "/insights/vendor-spending-totals"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/india-gst-ready-vendors",
    title: "India GST-Ready Vendors",
    eyebrow: "India Supplier Profiles",
    h1: "GST-Ready Vendor Profiles With Automatic GSTIN Lookup",
    lead: "Capture GST number, PAN, TAN, bank account, IFSC, bank branch, and UPI ID for Indian vendors in one structured record.",
    targetAudience: "Indian Finance and procurement teams",
    searchIntent: "India GST vendor profile fields in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Tax IDs", value: "GST, PAN, TAN" },
      { label: "Banking", value: "Acct, IFSC, Bank, Branch" },
      { label: "Instant Pay", value: "UPI ID" },
    ],
    overviewParagraphs: [
      "Finzola's India vendor card includes every tax and banking identifier Indian finance teams rely on, led by instant business detail lookup from a GST number.",
    ],
    capabilitiesTitle: "India Vendor Fields",
    capabilities: [
      "Tax IDs: GST number (with auto-fetch), PAN, and TAN.",
      "Banking: Account number, IFSC, bank name, and branch.",
      "Payments: Verified UPI ID for rapid settlements.",
      "Agreements, billing address, contact person, email, phone, and active status.",
    ],
    controlsParagraphs: [
      "Storing PAN and TAN directly on the vendor record simplifies quarterly TDS filing preparation.",
    ],
    walkthroughSteps: [
      { step: "Enter GST Number", detail: "Trigger automatic business detail lookup." },
      { step: "Add PAN & TAN", detail: "Record direct-tax identifiers." },
      { step: "Save Banking & UPI", detail: "Enter IFSC, account, branch, and UPI ID." },
      { step: "Upload Agreement", detail: "Attach signed supplier contract." },
    ],
    faqs: [
      {
        question: "Does Finzola fetch registered business details when entering a GST number?",
        answer: "Yes. Entering a GST number fetches registered business details automatically.",
      },
    ],
    relatedSlugs: ["/vendors/automatic-gstin-business-fetch", "/vendors/vendor-pan-and-tan-storage", "/vendors/indian-bank-account-ifsc-and-branch-records"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/automatic-gstin-business-fetch",
    title: "Automatic GSTIN Business Fetch",
    eyebrow: "Zero-Typo Onboarding",
    h1: "Enter a GST Number & Let Finzola Fetch Business Details",
    lead: "Populate registered legal name and business attributes automatically from a vendor's GSTIN during onboarding or approval.",
    targetAudience: "Indian Makers, Approvers, and Finance",
    searchIntent: "Automatic GST number lookup in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Input", value: "GST Number" },
      { label: "Action", value: "Auto-Fetch" },
      { label: "Accuracy", value: "Registered Details" },
    ],
    overviewParagraphs: [
      "Manual supplier entry creates spelling variants like 'Pvt Ltd' vs 'Private Limited'. Auto-fetching from GSTIN standardizes vendor names from day one.",
    ],
    capabilitiesTitle: "Auto-Fetch Advantages",
    capabilities: [
      "Pulls registered business details automatically upon GSTIN entry.",
      "Reduces onboarding time for Finance and Approvers.",
      "Improves GST and vendor spend grouping accuracy.",
    ],
    controlsParagraphs: [
      "Teams still review and append banking, UPI, and vendor agreements before paying.",
    ],
    walkthroughSteps: [
      { step: "Click Add Vendor", detail: "Open new vendor modal." },
      { step: "Input GSTIN", detail: "Enter supplier GST number." },
      { step: "Auto-Populate", detail: "Confirm fetched registered business details." },
      { step: "Complete Profile", detail: "Add IFSC, account, and save." },
    ],
    faqs: [
      {
        question: "What other tax IDs can be stored alongside GSTIN?",
        answer: "PAN and TAN are stored alongside GST number on Indian vendor records.",
      },
    ],
    relatedSlugs: ["/vendors/india-gst-ready-vendors", "/tax/gst-number-lookup-and-auto-fetch"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/vendor-pan-and-tan-storage",
    title: "Vendor PAN & TAN Storage",
    eyebrow: "Direct Tax Readiness",
    h1: "Store Vendor PAN & TAN Together for Easy TDS Compliance",
    lead: "Keep Permanent Account Numbers and Tax Deduction Account Numbers linked directly to every Indian supplier.",
    targetAudience: "Indian accountants and Finance teams",
    searchIntent: "Store vendor PAN and TAN in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Identifiers", value: "PAN & TAN" },
      { label: "Paired With", value: "GST Number" },
      { label: "Supports", value: "15 TDS Sections" },
    ],
    overviewParagraphs: [
      "TDS challan deposits and quarterly returns rely on accurate vendor PANs. Storing PAN and TAN inside the Vendor Master eliminates last-minute email chases at quarter-end.",
    ],
    capabilitiesTitle: "Direct Tax Benefits",
    capabilities: [
      "Centralized PAN and TAN fields on every India vendor.",
      "Paired easily with Section 194C/194J/194I expense deductions.",
      "Always visible to Finance during payment and TDS tab checks.",
    ],
    controlsParagraphs: [
      "Vendor tax IDs are accessible per company and never duplicated across unrelated entities.",
    ],
    walkthroughSteps: [
      { step: "Open Vendor Record", detail: "Edit supplier in /vendors." },
      { step: "Enter PAN & TAN", detail: "Store verified numbers." },
      { step: "Tag TDS on Bills", detail: "Apply TDS section at expense entry." },
      { step: "Export TDS Sheet", detail: "Pull clean compliance data." },
    ],
    faqs: [
      {
        question: "Why store PAN on the vendor record?",
        answer: "Having PAN stored once per vendor ensures clean TDS reporting and filing readiness without re-asking suppliers.",
      },
    ],
    relatedSlugs: ["/tax/preparing-tds-data-for-quarterly-filing", "/vendors/india-gst-ready-vendors"],
    visualKind: "tds",
  },
  {
    slug: "/vendors/indian-bank-account-ifsc-and-branch-records",
    title: "Indian Bank Account, IFSC & Branch Records",
    eyebrow: "Settlement Accuracy",
    h1: "Verified Account Number, IFSC, Bank & Branch on Every Supplier",
    lead: "Give Finance reliable settlement coordinates right inside the vendor record so bank transfers happen without typos.",
    targetAudience: "Indian Finance and accounts payable teams",
    searchIntent: "Store Indian vendor bank account and IFSC in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Fields", value: "Account, IFSC, Bank, Branch" },
      { label: "Verified By", value: "Finance / Org Admin" },
      { label: "Used In", value: "Payment Queue" },
    ],
    overviewParagraphs: [
      "Every Indian supplier record includes dedicated fields for account number, IFSC code, bank name, and branch alongside payment agreements.",
    ],
    capabilitiesTitle: "Banking Record Features",
    capabilities: [
      "Structured fields prevent IFSC or account number omissions.",
      "Accessible directly while working the Finance payment queue.",
      "Supports clean verification alongside vendor agreements on file.",
    ],
    controlsParagraphs: [
      "Changes to vendor profiles remain scoped to authorized company managers.",
    ],
    walkthroughSteps: [
      { step: "Enter Bank Details", detail: "Add account number, IFSC, bank, and branch." },
      { step: "Attach Agreement", detail: "Confirm bank mandate matches contract." },
      { step: "Pay Net Payable", detail: "Transfer funds accurately from queue." },
      { step: "Log Reference", detail: "Record UTR and upload receipt." },
    ],
    faqs: [
      {
        question: "Can Indian vendors also carry a UPI ID alongside bank details?",
        answer: "Yes. Both bank/IFSC details and UPI ID are supported on Indian vendor records.",
      },
    ],
    relatedSlugs: ["/payments/india-bank-transfers-account-and-ifsc", "/vendors/registered-vendor-upi-id-management"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/registered-vendor-upi-id-management",
    title: "Registered Vendor UPI ID Management",
    eyebrow: "Fast Indian Payments",
    h1: "Store UPI IDs on Registered Vendors for Instant Settlements",
    lead: "Support both bank transfers and UPI payouts for Indian suppliers without maintaining separate spreadsheets.",
    targetAudience: "Indian Finance and operations",
    searchIntent: "Vendor UPI ID field in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 8",
    keyFacts: [
      { label: "Field", value: "UPI ID" },
      { label: "Also Supports", value: "Custom One-Off Payees" },
      { label: "Proof", value: "Screenshot Upload" },
    ],
    overviewParagraphs: [
      "Small agencies, couriers, and local service providers in India often prefer UPI payouts. Storing their verified UPI ID directly on their vendor record speeds up Finance settlement.",
    ],
    capabilitiesTitle: "UPI Vendor Capabilities",
    capabilities: [
      "Dedicated Payments UPI ID field on India vendor profiles.",
      "Complemented by ad-hoc UPI ID support for one-off custom payees.",
      "Full proof screenshot and transaction reference logging.",
    ],
    controlsParagraphs: [
      "UPI payouts obey the exact same approval and pool balance controls as bank transfers.",
    ],
    walkthroughSteps: [
      { step: "Save UPI ID", detail: "Add supplier UPI ID in /vendors." },
      { step: "Submit Invoice", detail: "Tag GST/TDS and pick registered vendor." },
      { step: "Pay via UPI", detail: "Finance settles net amount using stored UPI." },
      { step: "Attach Proof", detail: "Upload UPI screenshot and ref." },
    ],
    faqs: [
      {
        question: "When should I use a registered vendor UPI ID vs. a custom payee?",
        answer: "Use a registered vendor for recurring suppliers whose spend you want grouped; use a custom payee for one-off purchases.",
      },
    ],
    relatedSlugs: ["/payments/settling-one-off-custom-upi-payments", "/capture/custom-payees-with-upi"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/uae-vat-ready-vendors",
    title: "UAE VAT-Ready Vendors",
    eyebrow: "UAE Supplier Profiles",
    h1: "VAT-Ready Vendor Profiles Built for UAE & International Transfers",
    lead: "Store UAE Tax Registration Numbers (TRN), IBAN, SWIFT/BIC, account holder names, and AED or multi-currency preferences cleanly.",
    targetAudience: "UAE Finance and operations teams",
    searchIntent: "UAE VAT vendor master with TRN and IBAN in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Tax ID", value: "TRN" },
      { label: "Banking", value: "IBAN, SWIFT/BIC" },
      { label: "Currency", value: "AED & Multi-Currency" },
    ],
    overviewParagraphs: [
      "UAE suppliers carry different tax and banking identifiers than Indian vendors. Finzola builds UAE TRN, IBAN, SWIFT/BIC, and AED support natively into the Vendor Master.",
    ],
    capabilitiesTitle: "UAE Vendor Fields",
    capabilities: [
      "Tax IDs: TRN (Tax Registration Number).",
      "Banking: IBAN, SWIFT / BIC, and Account Holder name.",
      "Currency: AED and additional currencies configured per company.",
      "Agreements on file, billing address, contacts, and active status.",
    ],
    controlsParagraphs: [
      "Pairs with UAE VAT invoice OCR so TRN and 5% VAT data stay aligned from entry to settlement.",
    ],
    walkthroughSteps: [
      { step: "Add UAE Vendor", detail: "Open /vendors inside UAE entity." },
      { step: "Enter TRN", detail: "Record supplier's UAE Tax Registration Number." },
      { step: "Add IBAN & SWIFT", detail: "Save beneficiary IBAN, SWIFT/BIC, and holder name." },
      { step: "Attach Agreement", detail: "Upload vendor contract for payment review." },
    ],
    faqs: [
      {
        question: "Does Finzola support currencies besides AED for UAE companies?",
        answer: "Yes. Finzola supports AED and other currencies per company for UAE international vendor transfers.",
      },
    ],
    relatedSlugs: ["/vendors/uae-trn-tax-registration-number-tracking", "/vendors/uae-iban-swift-bic-and-account-holder-records", "/tax/uae-vat-and-trn-compliance"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/vendors/uae-trn-tax-registration-number-tracking",
    title: "UAE TRN (Tax Registration Number) Tracking",
    eyebrow: "UAE Tax Compliance",
    h1: "Maintain Verified UAE Vendor TRNs for Clean VAT Records",
    lead: "Store each UAE vendor's Tax Registration Number once in the Vendor Master for reliable VAT invoice matching and reporting.",
    targetAudience: "UAE accountants and Finance",
    searchIntent: "UAE TRN storage for vendors in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Field", value: "TRN" },
      { label: "Region", value: "United Arab Emirates" },
      { label: "Use", value: "VAT Invoice Compliance" },
    ],
    overviewParagraphs: [
      "Federal Tax Authority VAT compliance relies on valid supplier TRNs. Storing TRN directly on every UAE vendor record avoids manual checks before settling bills.",
    ],
    capabilitiesTitle: "TRN Governance",
    capabilities: [
      "Dedicated TRN field per UAE vendor record.",
      "Links cleanly to extracted UAE VAT tax invoices.",
      "Available during Approver and Finance reviews.",
    ],
    controlsParagraphs: [
      "Isolated cleanly inside UAE company workspaces without Indian GST/TDS clutter.",
    ],
    walkthroughSteps: [
      { step: "Collect TRN", detail: "Read supplier's Tax Registration Number from invoice." },
      { step: "Store on Vendor", detail: "Save TRN in UAE Vendor Master." },
      { step: "Process VAT Bills", detail: "Match incoming AED VAT invoices." },
      { step: "Export Reports", detail: "Pull period spend packs in Excel." },
    ],
    faqs: [
      {
        question: "Can a UAE vendor be created with TRN during approval?",
        answer: "Yes. First-time UAE vendors appearing on an invoice can be added directly during approval.",
      },
    ],
    relatedSlugs: ["/vendors/uae-vat-ready-vendors", "/tax/uae-vat-and-trn-compliance"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/vendors/uae-iban-swift-bic-and-account-holder-records",
    title: "UAE IBAN, SWIFT/BIC & Account Holder Records",
    eyebrow: "International Transfers",
    h1: "Store IBAN, SWIFT/BIC & Account Holder Names Ready for Wire Payouts",
    lead: "Ensure domestic UAE transfers and international vendor wires carry exact beneficiary banking coordinates.",
    targetAudience: "UAE Finance and treasury",
    searchIntent: "Store IBAN and SWIFT BIC for UAE vendors in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Fields", value: "IBAN, SWIFT/BIC, Holder" },
      { label: "Scope", value: "Local & International" },
      { label: "Currency", value: "AED & Others" },
    ],
    overviewParagraphs: [
      "International transfers fail or incur costly bank returns when IBAN or SWIFT/BIC codes are mistyped. Finzola stores beneficiary banking once so every future invoice settles cleanly.",
    ],
    capabilitiesTitle: "Wire Readiness",
    capabilities: [
      "IBAN, SWIFT/BIC, and exact Account Holder name stored on vendor.",
      "Supports AED and multi-currency supplier contracts.",
      "Ready to inspect alongside vendor agreement during payment review.",
    ],
    controlsParagraphs: [
      "Finance logs wire confirmation references and bank receipts on payout completion.",
    ],
    walkthroughSteps: [
      { step: "Verify Mandate", detail: "Confirm IBAN and SWIFT/BIC on supplier letterhead." },
      { step: "Save Vendor Banking", detail: "Store IBAN, SWIFT/BIC, and holder name." },
      { step: "Wire Funds", detail: "Settle approved UAE invoices accurately." },
      { step: "Attach Advice", detail: "Upload SWIFT confirmation as payment proof." },
    ],
    faqs: [
      {
        question: "Why does Finzola capture Account Holder separately on UAE vendors?",
        answer: "Bank compliance checks in the UAE match beneficiary account holder names strictly against IBAN.",
      },
    ],
    relatedSlugs: ["/payments/uae-iban-and-swift-bic-transfers", "/vendors/uae-vat-ready-vendors"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/vendors/multi-currency-vendor-profiles",
    title: "Multi-Currency Vendor Profiles",
    eyebrow: "Global Suppliers",
    h1: "Support AED & Multi-Currency Suppliers Per Company",
    lead: "Handle UAE dirham billing alongside international software and service vendors in configured company currencies.",
    targetAudience: "UAE and multi-entity Finance",
    searchIntent: "Multi-currency vendor records in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "UAE Base", value: "AED" },
      { label: "Additional", value: "Other Currencies" },
      { label: "Transfers", value: "SWIFT / IBAN Ready" },
    ],
    overviewParagraphs: [
      "UAE companies frequently settle local suppliers in AED and international cloud or consulting vendors in USD, EUR, or GBP. Finzola supports AED and additional currencies per company.",
    ],
    capabilitiesTitle: "Multi-Currency Capabilities",
    capabilities: [
      "Base company currency configured during onboarding.",
      "Support for AED and other currencies across UAE vendor accounts.",
      "Clean transaction reference and wire proof archival.",
    ],
    controlsParagraphs: [
      "Pair with our Currency Equivalent Estimator for treasury planning across INR, AED, and USD.",
    ],
    walkthroughSteps: [
      { step: "Set Base Currency", detail: "Select company currency at registration." },
      { step: "Configure Vendors", detail: "Add local AED or international SWIFT suppliers." },
      { step: "Approve & Settle", detail: "Maintain complete wire documentation." },
      { step: "Track Totals", detail: "Inspect vendor spend in Insights." },
    ],
    faqs: [
      {
        question: "Which currencies are supported at organization setup?",
        answer: "Finzola offers full base-currency selection during registration with auto-mapping for India (INR), UAE (AED), US (USD), UK (GBP), Singapore (SGD), and Saudi Arabia (SAR).",
      },
    ],
    relatedSlugs: ["/payments/multi-currency-company-support", "/calculators/currency-reference-estimator"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/vendors/vendor-agreements-on-file",
    title: "Vendor Agreements On File",
    eyebrow: "Contract Visibility",
    h1: "Keep Signed Vendor Agreements Attached Right to the Vendor Record",
    lead: "Upload each vendor's agreement and store it with the vendor record, ready to inspect whenever an expense or payment is reviewed.",
    targetAudience: "Approvers, Finance, and legal/procurement",
    searchIntent: "Store vendor contracts and agreements in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Storage", value: "Attached to Vendor" },
      { label: "Visible", value: "During Payment Review" },
      { label: "Benefit", value: "Verify Terms & Rates" },
    ],
    overviewParagraphs: [
      "Approvers and Finance often need to check whether an invoice matches agreed contract rates or payment terms. Storing agreements directly on the vendor record puts contracts one click away.",
    ],
    capabilitiesTitle: "Agreement Benefits",
    capabilities: [
      "Upload signed supplier contract straight onto the vendor profile.",
      "Accessible whenever Approvers or Finance review a payment.",
      "Keeps contracts tied to the specific company entity.",
    ],
    controlsParagraphs: [
      "Stored safely in Finzola's managed cloud file storage alongside invoices and proofs.",
    ],
    walkthroughSteps: [
      { step: "Open Vendor Record", detail: "Edit supplier in /vendors." },
      { step: "Upload Agreement", detail: "Attach signed contract PDF." },
      { step: "Review Invoice", detail: "Cross-check bill rates against contract terms." },
      { step: "Settle With Confidence", detail: "Pay verified compliant invoices." },
    ],
    faqs: [
      {
        question: "Who can view uploaded vendor agreements?",
        answer: "Authorized reviewers inside the company can view vendor agreements whenever a payment is reviewed.",
      },
    ],
    relatedSlugs: ["/vendors", "/approvals/reviewing-attached-invoices-and-line-items", "/payments/end-of-period-payment-and-tds-reconciliation"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/creating-vendors-from-real-invoices",
    title: "Creating Vendors From Real Invoices",
    eyebrow: "Organic Onboarding",
    h1: "Add New Vendors During Approval So Your Master Grows From Real Spend",
    lead: "Keep operations fast for Makers while building structured vendor records whenever a legitimate new supplier invoice is approved.",
    targetAudience: "Approvers and Org Admins",
    searchIntent: "Create vendor from invoice in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Trigger", value: "During Approval" },
      { label: "Source", value: "Submitted Invoice" },
      { label: "Benefit", value: "No Pre-Creation Delay" },
    ],
    overviewParagraphs: [
      "Pre-populating hundreds of dormant suppliers creates clutter. Finzola lets Approvers add new suppliers straight from real approved invoices so your vendor master stays lean and accurate.",
    ],
    capabilitiesTitle: "How It Helps",
    capabilities: [
      "Makers aren't stalled waiting for manual vendor master pre-setup.",
      "Approvers review the real invoice and promote the supplier cleanly.",
      "Supports GSTIN auto-fetch or UAE TRN/IBAN entry on creation.",
    ],
    controlsParagraphs: [
      "Only authorized Approvers or Admins onboard permanent vendors during review, maintaining master data quality.",
    ],
    walkthroughSteps: [
      { step: "Maker Submits Bill", detail: "Upload invoice from new vendor." },
      { step: "Open Approval", detail: "Approver inspects extracted supplier details." },
      { step: "Add to Vendor Master", detail: "Save supplier with tax IDs & banking." },
      { step: "Pay & Track", detail: "Future bills link cleanly to the new vendor." },
    ],
    faqs: [
      {
        question: "Do we have to add every one-time payee to the Vendor Master?",
        answer: "No. One-off payouts can use a custom payee with UPI ID, while recurring suppliers can be added during approval.",
      },
    ],
    relatedSlugs: ["/approvals/adding-new-vendors-during-approval", "/capture/custom-payees-with-upi", "/vendors"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/vendor-billing-address-contacts-and-active-status",
    title: "Vendor Billing Address, Contacts & Active Status",
    eyebrow: "Master Maintenance",
    h1: "Maintain Billing Addresses, Contacts & Active Status Over Time",
    lead: "Store billing addresses, contact names, emails, phone numbers, and active/inactive flags to keep your vendor list clean.",
    targetAudience: "Finance and Org Admins",
    searchIntent: "Manage vendor contacts and active status in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Contacts", value: "Person, Email, Phone" },
      { label: "Location", value: "Billing Address" },
      { label: "Lifecycle", value: "Active Status Toggle" },
    ],
    overviewParagraphs: [
      "Clean contact records speed up vendor remittance follow-ups, while an active status toggle hides retired vendors from new submissions without erasing historical spend.",
    ],
    capabilitiesTitle: "Contact & Hygiene Fields",
    capabilities: [
      "Billing address matching supplier GST/VAT registration.",
      "Primary contact person, email address, and phone number.",
      "Active status toggle to archive retired suppliers cleanly.",
    ],
    controlsParagraphs: [
      "Deactivating an old supplier keeps historical invoices, proofs, and TDS challans intact for audits.",
    ],
    walkthroughSteps: [
      { step: "Edit Vendor", detail: "Open supplier card in /vendors." },
      { step: "Update Contacts", detail: "Keep billing address, email, and phone current." },
      { step: "Toggle Active Status", detail: "Deactivate vendors no longer used." },
      { step: "Keep Clean Lists", detail: "Makers only see active suppliers." },
    ],
    faqs: [
      {
        question: "Does marking a vendor inactive delete past expense records?",
        answer: "No. Historical expenses, proofs, and vendor spend totals stay preserved; inactive status simply keeps the active selection list clean.",
      },
    ],
    relatedSlugs: ["/vendors/one-vendor-master-per-company", "/payments/payment-proof-emails-for-vendors"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/cross-company-vendor-directory",
    title: "Cross-Company Vendor Directory",
    eyebrow: "Super Admin View",
    h1: "View Vendors Across Every Company in One Super Admin Directory",
    lead: "Super Admins inspect vendor directories across all onboarded companies without losing entity-level separation.",
    targetAudience: "Super Admins and group procurement",
    searchIntent: "Cross-company vendor directory in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/vendors",
    keyFacts: [
      { label: "Route", value: "/super-admin/vendors" },
      { label: "Scope", value: "All Companies" },
      { label: "Role", value: "Super Admin" },
    ],
    overviewParagraphs: [
      "Group procurement leaders often want to see which suppliers serve multiple subsidiaries across India and the UAE. The Super Admin vendor directory aggregates visibility cleanly.",
    ],
    capabilitiesTitle: "Directory Capabilities",
    capabilities: [
      "Browse registered suppliers across all onboarded companies.",
      "Verify tax IDs (GSTIN/TRN) and active status consistently.",
      "Pair with platform-wide reports and whole-company Excel exports.",
    ],
    controlsParagraphs: [
      "Standard company users remain strictly isolated to their active company's vendor master.",
    ],
    walkthroughSteps: [
      { step: "Open Super Admin", detail: "Navigate to /super-admin/vendors." },
      { step: "Inspect Suppliers", detail: "Review vendor listings across entities." },
      { step: "Compare Analytics", detail: "Check group spend by vendor and company." },
      { step: "Export Data", detail: "Download platform reports." },
    ],
    faqs: [
      {
        question: "Can Org Admins see vendors in other companies?",
        answer: "No. Org Admins only view the vendor master of their assigned company; cross-company views belong to Super Admins.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/vendors/one-vendor-master-per-company", "/insights/vendor-spending-totals"],
    visualKind: "workspace",
  },
  // Remaining 11 focused vendor pages -> total 20!
  {
    slug: "/vendors/custom-one-off-payees-vs-registered-vendors",
    title: "Custom One-Off Payees Vs. Registered Vendors",
    eyebrow: "Payee Strategy",
    h1: "When to Use a Registered Vendor vs. a Custom UPI Payee",
    lead: "Keep your Vendor Master lean by reserving permanent records for recurring suppliers while settling one-offs via custom UPI payees.",
    targetAudience: "Makers, Approvers, and Finance",
    searchIntent: "Difference between registered vendor and custom payee in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 5, 8",
    keyFacts: [
      { label: "Registered", value: "Recurring & Contracts" },
      { label: "Custom UPI", value: "One-Off Payouts" },
      { label: "Promotion", value: "Add During Approval" },
    ],
    overviewParagraphs: [
      "Deciding between a permanent vendor master record and a one-off payee keeps accounting clean without slowing down urgent local bills.",
    ],
    capabilitiesTitle: "Comparison Guide",
    capabilities: [
      "Use Registered Vendors when recurring invoices, GSTIN/TRN, TDS/PAN, or signed agreements apply.",
      "Use Custom Payees with UPI ID for ad-hoc one-time payments.",
      "Promote first-time recurring vendors during approval whenever needed.",
    ],
    controlsParagraphs: [
      "Both options enforce duplicate invoice checks, pool limits, and payment proof capture.",
    ],
    walkthroughSteps: [
      { step: "Check Frequency", detail: "Will we pay this payee again?" },
      { step: "Pick Path", detail: "Select Registered Vendor or Custom UPI." },
      { step: "Capture Bill", detail: "Upload invoice and apply TDS if required." },
      { step: "Promote Later", detail: "Add as vendor during approval if recurring." },
    ],
    faqs: [
      {
        question: "Do custom payees show up in Vendor Spending Totals?",
        answer: "Vendor Spending Totals group spend cleanly per registered vendor record.",
      },
    ],
    relatedSlugs: ["/capture/custom-payees-with-upi", "/capture/selecting-registered-vendors", "/vendors/creating-vendors-from-real-invoices"],
    visualKind: "vendor-in",
  },
  {
    slug: "/vendors/india-and-uae-vendor-onboarding-checklist",
    title: "India & UAE Vendor Onboarding Checklist",
    eyebrow: "Operational Guide",
    h1: "Everything Needed to Onboard an India or UAE Vendor Cleanly",
    lead: "Prepare tax identifiers, banking credentials, agreements, and contact details before adding suppliers to Finzola.",
    targetAudience: "Finance and procurement staff",
    searchIntent: "Checklist to add a new vendor in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "India Docs", value: "GSTIN, PAN, TAN, IFSC" },
      { label: "UAE Docs", value: "TRN, IBAN, SWIFT/BIC" },
      { label: "Both", value: "Agreement & Contacts" },
    ],
    overviewParagraphs: [
      "Collecting complete supplier packets once prevents payout rejections and missing PANs at TDS filing time.",
    ],
    capabilitiesTitle: "Required Onboarding Items",
    capabilities: [
      "India: GST number (for auto-fetch), PAN, TAN, Account/IFSC/bank/branch, UPI ID.",
      "UAE: TRN, IBAN, SWIFT/BIC, account holder name, currency (AED/other).",
      "Common: Signed vendor agreement PDF, billing address, contact person, email, phone.",
    ],
    controlsParagraphs: [
      "Complete vendor profiles accelerate Finance payment runs and audit verification.",
    ],
    walkthroughSteps: [
      { step: "Collect Tax IDs", detail: "Obtain GSTIN/PAN/TAN or UAE TRN." },
      { step: "Verify Bank Mandate", detail: "Confirm IFSC/Account or IBAN/SWIFT." },
      { step: "Attach Contract", detail: "Upload PDF agreement to vendor profile." },
      { step: "Set Active", detail: "Enable vendor for Makers across the company." },
    ],
    faqs: [
      {
        question: "Can vendor details be edited later if a supplier changes banks?",
        answer: "Yes. Authorized Finance or Admin users can update banking and contact records inside /vendors.",
      },
    ],
    relatedSlugs: ["/vendors/india-gst-ready-vendors", "/vendors/uae-vat-ready-vendors", "/vendors/vendor-agreements-on-file"],
    visualKind: "vendor-ae",
  },
  {
    slug: "/vendors/preventing-payouts-to-wrong-bank-accounts",
    title: "Preventing Payouts To Wrong Bank Accounts",
    eyebrow: "Payment Safety",
    h1: "Centralized Vendor Masters Eliminate Ad-Hoc Bank Detail Errors",
    lead: "Lock bank coordinates and agreements inside the Vendor Master so Finance pays verified accounts every time.",
    targetAudience: "Finance and internal controls",
    searchIntent: "Prevent bank transfer errors with Finzola vendor master",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Source", value: "One Master Record" },
      { label: "India", value: "IFSC + Account" },
      { label: "UAE", value: "IBAN + Account Holder" },
    ],
    overviewParagraphs: [
      "When staff type bank numbers on every invoice, typos and fraudulent account swaps happen. Storing bank details once per vendor removes manual re-entry.",
    ],
    capabilitiesTitle: "Control Measures",
    capabilities: [
      "Bank details live centrally in /vendors rather than free-text fields.",
      "Vendor agreements sit right beside bank details during payment review.",
      "Transaction reference and proof are archived on every payout.",
    ],
    controlsParagraphs: [
      "Activity logs record significant changes across the company for traceability.",
    ],
    walkthroughSteps: [
      { step: "Verify Once", detail: "Confirm bank account & agreement at onboarding." },
      { step: "Reuse Safely", detail: "Makers select existing vendor from list." },
      { step: "Review Before Pay", detail: "Finance checks vendor agreement if needed." },
      { step: "Save Proof", detail: "Archive UTR/SWIFT receipt with expense." },
    ],
    faqs: [
      {
        question: "Why keep vendor agreements directly on the vendor record?",
        answer: "So reviewers can verify supplier terms and account mandates whenever a payment is reviewed.",
      },
    ],
    relatedSlugs: ["/vendors/vendor-agreements-on-file", "/payments/india-bank-transfers-account-and-ifsc", "/payments/uae-iban-and-swift-bic-transfers"],
    visualKind: "security",
  },
  {
    slug: "/vendors/grouping-spend-accurately-by-vendor",
    title: "Grouping Spend Accurately By Vendor",
    eyebrow: "Spend Visibility",
    h1: "Clean Vendor Records Power Accurate Spend Grouping",
    lead: "Ensure every logistics, cloud, and consulting bill rolls up under one canonical vendor name inside Insights and Excel.",
    targetAudience: "Finance, procurement, and Org Admins",
    searchIntent: "Group company spend by vendor in Finzola",
    sourceRef: "Finzola Product Overview PDF pp. 8-9",
    keyFacts: [
      { label: "Report", value: "Vendor Spending Totals" },
      { label: "Driver", value: "Normalized Vendor ID" },
      { label: "Export", value: "Excel & API" },
    ],
    overviewParagraphs: [
      "When the same vendor appears under three spelling variations, procurement negotiations suffer. One vendor master per company ensures clean spend totals.",
    ],
    capabilitiesTitle: "Grouping Benefits",
    capabilities: [
      "GSTIN auto-fetch prevents duplicate Indian supplier names.",
      "Vendor Spending Totals highlight top suppliers automatically.",
      "Supports Data Platform API consumption via the vendors & expenses scopes.",
    ],
    controlsParagraphs: [
      "Active status flags help keep vendor lists clean over time.",
    ],
    walkthroughSteps: [
      { step: "Standardize Master", detail: "Onboard suppliers with GSTIN/TRN." },
      { step: "Link Bills", detail: "Associate invoices to canonical vendor." },
      { step: "Open Insights", detail: "View Vendor Spending Totals." },
      { step: "Negotiate Better", detail: "Use accurate totals for annual renewals." },
    ],
    faqs: [
      {
        question: "Can external BI tools read vendor data from Finzola?",
        answer: "Yes. The Data Platform API includes both 'vendors' and 'expenses' scopes.",
      },
    ],
    relatedSlugs: ["/insights/vendor-spending-totals", "/vendors/automatic-gstin-business-fetch", "/integrations/scoped-api-keys"],
    visualKind: "calendar",
  },
  {
    slug: "/vendors/vendor-contact-person-email-and-phone",
    title: "Vendor Contact Person, Email & Phone",
    eyebrow: "Supplier Contacts",
    h1: "Keep Supplier Contact Details One Click Away",
    lead: "Store billing contact person, email, and phone directly on each vendor so Finance resolves invoice or proof queries quickly.",
    targetAudience: "Finance and operations",
    searchIntent: "Vendor contact fields in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 8",
    keyFacts: [
      { label: "Fields", value: "Contact, Email, Phone" },
      { label: "Used For", value: "Proof & Clarifications" },
      { label: "Visibility", value: "Company Scoped" },
    ],
    overviewParagraphs: [
      "When Finance needs to forward a payment confirmation email or clarify an invoice line item, having the supplier's billing contact right on the vendor profile saves searching old inbox threads.",
    ],
    capabilitiesTitle: "Contact Benefits",
    capabilities: [
      "Stores contact person, email, and phone on every vendor.",
      "Pairs smoothly with Finzola's vendor-ready payment confirmation emails.",
      "Visible to Approvers and Finance during payment reviews.",
    ],
    controlsParagraphs: [
      "Maintained per company inside /vendors.",
    ],
    walkthroughSteps: [
      { step: "Record Contact", detail: "Enter billing contact person, email, and phone." },
      { step: "Forward Proofs", detail: "Email payment reference and receipt link." },
      { step: "Resolve Queries", detail: "Call or email billing contact rapidly." },
      { step: "Keep Updated", detail: "Refresh contact if account manager changes." },
    ],
    faqs: [
      {
        question: "Does Finzola automatically email vendors on payment?",
        answer: "Payment confirmation emails include the transaction reference, payment date, and links to invoice and proof so Finance can forward them straight to the vendor.",
      },
    ],
    relatedSlugs: ["/payments/payment-proof-emails-for-vendors", "/vendors/vendor-billing-address-contacts-and-active-status"],
    visualKind: "digest",
  },
];

export const VENDORS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("vendors", t)
);
