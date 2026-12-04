import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

function makeGlossaryTopic(params: {
  slug: string;
  term: string;
  eyebrow: string;
  h1: string;
  lead: string;
  details: string[];
  usedInFinzola: string[];
  related: string[];
}): TopicBlueprint {
  return {
    slug: params.slug,
    title: params.term,
    eyebrow: params.eyebrow,
    h1: params.h1,
    lead: params.lead,
    layoutVariant: "glossary",
    targetAudience: "Operations staff, new finance hires, and founders",
    searchIntent: `What is ${params.term} in Finzola expense management`,
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Category", value: "Finzola Glossary" },
      { label: "Jurisdiction", value: params.eyebrow },
      { label: "Usage", value: "Expense & Tax Ops" },
    ],
    overviewParagraphs: params.details,
    capabilitiesTitle: "How Finzola Handles This",
    capabilities: params.usedInFinzola,
    controlsParagraphs: [
      "Educational terminology reference only, always verify legal filings with your organization's tax or accounting advisor.",
    ],
    walkthroughSteps: [
      { step: "Understand Concept", detail: `Review how ${params.term} fits invoice-to-payment control.` },
      { step: "Locate in Finzola", detail: "See exact screen where Finzola captures or enforces it." },
      { step: "Run Numbers", detail: "Explore related Finzola calculators if applicable." },
      { step: "Apply in Practice", detail: "Follow linked operational guides." },
    ],
    faqs: [
      {
        question: `Where does ${params.term} appear inside Finzola?`,
        answer: params.usedInFinzola[0],
      },
    ],
    relatedSlugs: params.related,
    visualKind: "tds",
  };
}

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/glossary",
    title: "Glossary",
    eyebrow: "Terminology Reference",
    h1: "Key Expense, Tax & Banking Terms Explained Clearly",
    lead: "Plain-English explanations of India GST/TDS, UAE VAT/TRN, IBAN, SWIFT/BIC, UPI, Challans, Petty Cash pools, and Maker-Checker controls used inside Finzola.",
    layoutVariant: "hub",
    targetAudience: "Makers, new finance staff, and business teams",
    searchIntent: "Finzola financial and tax terminology glossary",
    sourceRef: "Finzola Product Overview PDF pp. 3-13",
    keyFacts: [
      { label: "Entries", value: "9 Core Terms + Hub" },
      { label: "Regions", value: "India & UAE" },
      { label: "Scope", value: "Educational Reference" },
    ],
    overviewParagraphs: [
      "Working across Indian and UAE entities involves specialized tax and banking acronyms. This glossary defines every core term Finzola uses across invoice capture, vendor onboarding, payments, and tax exports.",
      "Note: Definitions are provided for educational clarity alongside Finzola's platform workflows and do not constitute formal legal or tax advice.",
    ],
    capabilitiesTitle: "Covered Glossary Topics",
    capabilities: [
      "India Tax: GSTIN, PAN, TAN, TDS Section Codes, and Government Challans.",
      "UAE Tax & Banking: TRN (Tax Registration Number), VAT, IBAN, and SWIFT/BIC.",
      "Payments & Controls: UPI & Custom Payees, Petty Cash vs. Vendor Pools, and Maker-Checker Auto-Approval.",
    ],
    controlsParagraphs: [
      "Each glossary entry links directly to the Finzola feature page and calculator where that concept operates.",
    ],
    walkthroughSteps: [
      { step: "Pick a Term", detail: "Select India, UAE, or control terminology below." },
      { step: "Read Definition", detail: "Learn what the code or rule means operationally." },
      { step: "See Finzola Usage", detail: "Jump straight to the matching Finzola screen." },
      { step: "Try Calculators", detail: "Test formulas interactively in /calculators." },
    ],
    faqs: [
      {
        question: "Does Finzola's glossary provide personalized tax advice?",
        answer: "No. This section provides accurate educational explanations of terminology supported by Finzola workflows.",
      },
    ],
    relatedSlugs: [
      "/glossary/gstin-goods-and-services-tax-identification-number",
      "/glossary/tds-and-section-codes-194c-194j-194i-etc",
      "/glossary/uae-trn-and-vat",
      "/glossary/maker-checker-and-auto-approval",
    ],
    visualKind: "tds",
  },
  makeGlossaryTopic({
    slug: "/glossary/gstin-goods-and-services-tax-identification-number",
    term: "GSTIN (Goods and Services Tax Identification Number)",
    eyebrow: "India Tax ID",
    h1: "What Is GSTIN & How Finzola Auto-Fetches Vendor Details",
    lead: "The 15-character registration identifier assigned to GST-registered businesses in India, used by Finzola to auto-fetch registered vendor details.",
    details: [
      "A GSTIN uniquely identifies a tax-registered supplier in India and embeds the state code and business PAN.",
      "When onboarding an Indian supplier in Finzola's Vendor Master, entering the GSTIN triggers automatic lookup of registered business details.",
    ],
    usedInFinzola: [
      "India GST-ready vendor profiles in /vendors auto-fetch official business details from GSTIN.",
      "AI invoice reading extracts GST figures from supplier PDFs and carries GST details through approvals and Excel exports.",
    ],
    related: ["/vendors/automatic-gstin-business-fetch", "/tax/indian-gst-invoice-handling", "/calculators/indian-gst-breakdown-calculator"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/pan-and-tan-identifiers",
    term: "PAN & TAN Identifiers",
    eyebrow: "India Direct Tax",
    h1: "Understanding PAN & TAN in Vendor & TDS Workflows",
    lead: "Permanent Account Number (PAN) identifies taxpayers and vendors; Tax Deduction Account Number (TAN) identifies entities deducting TDS.",
    details: [
      "Indian income tax compliance depends on accurate vendor PAN records to credit withheld TDS properly against each supplier.",
      "Storing PAN and TAN alongside GSTIN inside Finzola's Vendor Master keeps quarterly TDS preparation organized.",
    ],
    usedInFinzola: [
      "Stored directly on every India GST-ready vendor record inside /vendors.",
      "Supports end-to-end TDS tracking and dedicated TDS Excel export preparation.",
    ],
    related: ["/vendors/vendor-pan-and-tan-storage", "/tax/preparing-tds-data-for-quarterly-filing"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/tds-and-section-codes-194c-194j-194i-etc",
    term: "TDS & Section Codes (194C, 194J, 194I, etc.)",
    eyebrow: "India Withholding Tax",
    h1: "What Is Tax Deducted at Source (TDS) & Why Section Codes Matter",
    lead: "Legal withholding tax deducted by the paying company at invoice settlement and remitted to the Indian government under specific section codes.",
    details: [
      "When paying Indian contractors (194C), professionals (194J), landlords (194I), commission agents (194H), or goods suppliers (194Q), the payer deducts a prescribed percentage before wiring the net balance.",
      "Finzola supports 15 Indian TDS section codes right at expense entry so Approvers and Finance see gross, TDS, and net payable cleanly.",
    ],
    usedInFinzola: [
      "Makers pick the TDS section and rate on /expenses/new; Finzola computes TDS and net payable.",
      "Approvers review the TDS breakdown, Finance searches queues by TDS section/amount, and Excel exports generate a dedicated TDS tab.",
    ],
    related: ["/tax/indian-tds-workflow-overview", "/calculators/tds-and-net-payable-calculator", "/tax"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/tds-challan-and-deposit-date",
    term: "TDS Challan & Deposit Date",
    eyebrow: "Legal Remittance",
    h1: "What Is a TDS Challan & How Finzola Tracks Deposits",
    lead: "The government payment receipt reference confirming that deducted TDS has been remitted to Indian tax authorities.",
    details: [
      "Deducting TDS from a vendor bill creates a liability that must be deposited to the government via a challan.",
      "In Finzola's Finance workspace, a dedicated TDS Payments tab separates Outstanding from Deposited TDS and stores each challan reference number and deposit date.",
    ],
    usedInFinzola: [
      "Finance marks deducted TDS as deposited inside /finance TDS Payments tab with challan reference and deposit date.",
      "Outstanding and deposited items remain cleanly separated ready for filing.",
    ],
    related: ["/platform/tds-payments-tab", "/tax/tds-challan-and-deposits", "/guides/recording-tds-challans"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/uae-trn-and-vat",
    term: "UAE TRN & VAT",
    eyebrow: "UAE Tax System",
    h1: "Understanding UAE Tax Registration Numbers (TRN) & 5% VAT",
    lead: "The 15-digit Tax Registration Number issued by the UAE Federal Tax Authority for VAT-registered businesses operating in AED.",
    details: [
      "Valid UAE tax invoices display the supplier's TRN alongside taxable AED value and standard 5% Value Added Tax.",
      "Finzola's AI invoice reader extracts UAE VAT invoices natively, while UAE vendor profiles store TRN alongside IBAN and SWIFT/BIC.",
    ],
    usedInFinzola: [
      "UAE VAT-ready vendors in /vendors store TRN, IBAN, SWIFT/BIC, account holder, and AED preferences.",
      "AI extraction captures UAE VAT invoices including scanned or rotated PDFs.",
    ],
    related: ["/tax/uae-vat-and-trn-compliance", "/vendors/uae-vat-ready-vendors", "/calculators/uae-5-vat-calculator"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/iban-and-swift-bic",
    term: "IBAN & SWIFT / BIC",
    eyebrow: "UAE & International Banking",
    h1: "What Are IBAN and SWIFT/BIC Codes in UAE Vendor Settlements",
    lead: "International Bank Account Number (IBAN) and Bank Identifier Code (SWIFT/BIC) used for domestic UAE dirham and cross-border wire transfers.",
    details: [
      "In the UAE and international banking corridors, beneficiary bank details rely on standardized IBANs paired with SWIFT/BIC routing codes and exact account holder names.",
      "Storing IBAN, SWIFT/BIC, and account holder once inside Finzola's UAE Vendor Master prevents costly failed transfers.",
    ],
    usedInFinzola: [
      "UAE vendor records store IBAN, SWIFT/BIC, and account holder in /vendors.",
      "Supports AED and multi-currency payouts with bank confirmation proof archived on each expense.",
    ],
    related: ["/vendors/uae-iban-swift-bic-and-account-holder-records", "/payments/uae-iban-and-swift-bic-transfers"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/upi-id-and-custom-one-off-payees",
    term: "UPI ID & Custom One-Off Payees",
    eyebrow: "India Instant Payments",
    h1: "How UPI IDs Work for Registered Vendors & One-Off Custom Payees",
    lead: "Unified Payments Interface (UPI) virtual payment addresses used across India for instant vendor or ad-hoc petty cash payments.",
    details: [
      "Indian businesses frequently settle small bills, local services, and recurring vendors via UPI alongside NEFT/RTGS bank transfers.",
      "Finzola supports UPI IDs both on permanent India vendor records and on ad-hoc custom payees entered at expense creation.",
    ],
    usedInFinzola: [
      "Custom payees with a UPI ID handle one-off payments without cluttering the Vendor Master.",
      "Registered India vendors carry a dedicated Payments UPI ID field alongside IFSC and account number.",
    ],
    related: ["/capture/custom-payees-with-upi", "/payments/settling-one-off-custom-upi-payments", "/vendors/registered-vendor-upi-id-management"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/petty-cash-vs-vendor-payments-pool",
    term: "Petty Cash vs. Vendor Payments Pool",
    eyebrow: "Fund Pool Architecture",
    h1: "Understanding Finzola's Two Separate Fund Pools",
    lead: "Finzola separates small everyday monthly spend (Petty Cash) from supplier invoice settlements (Vendor Payments) with database-checked limits.",
    details: [
      "Petty Cash operates on a monthly limit with structured top-up requests reviewed by the Super Admin when balances run low.",
      "Vendor Payments operates on a dedicated company limit where approvals and payments exceeding remaining balance are blocked with clear remaining amounts.",
    ],
    usedInFinzola: [
      "Makers pick Petty cash or Vendor payment on every new expense.",
      "Personal spend limits also configure separately for Petty Cash and Vendor Payments.",
    ],
    related: ["/payments/petty-cash-monthly-pool", "/payments/vendor-payments-pool", "/calculators/petty-cash-burn-calculator"],
  }),
  makeGlossaryTopic({
    slug: "/glossary/maker-checker-and-auto-approval",
    term: "Maker-Checker & Auto-Approval",
    eyebrow: "Internal Controls",
    h1: "How Maker-Checker Separation & Spend-Limit Auto-Approval Work Together",
    lead: "Separate who submits an expense (Maker) from who approves (Approver) and who pays (Finance), while automating routine within-limit bills.",
    details: [
      "Maker-checker control prevents a single individual from submitting, approving, and paying their own expense.",
      "Inside Finzola, routine low-risk expenses within a user's personal spend limit and available fund pool balance can auto-approve straight to Finance, while exceptions route to peer Approvers.",
    ],
    usedInFinzola: [
      "Self-approval is hard-blocked on the server and database across all roles.",
      "Super Admins can require approval on every Org Admin submission regardless of amount.",
    ],
    related: ["/approvals/no-self-approval-rule", "/approvals/auto-approval-within-limits", "/roles"],
  }),
];

export const GLOSSARY_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("glossary", t)
);

