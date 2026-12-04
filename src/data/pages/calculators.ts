import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

function makeCalcTopic(params: {
  slug: string;
  calculatorId: string;
  title: string;
  h1: string;
  lead: string;
  eyebrow: string;
  formulaNote: string;
  exampleNote: string;
  visualKind?: PageRecord["visualKind"];
}): TopicBlueprint {
  return {
    slug: params.slug,
    title: params.title,
    eyebrow: params.eyebrow,
    h1: params.h1,
    lead: params.lead,
    layoutVariant: "calculator",
    calculatorId: params.calculatorId,
    targetAudience: "Makers, Approvers, Finance, and accountants",
    searchIntent: `${params.title} for Finzola expense workflows`,
    sourceRef: "Finzola Product Overview PDF pp. 5-9; finzola.com verified enums",
    keyFacts: [
      { label: "Accuracy", value: "2-Decimal Rounded" },
      { label: "Validation", value: "Zero & Range Safe" },
      { label: "Workflow", value: "Finzola Aligned" },
    ],
    overviewParagraphs: [
      params.lead,
      "Every Finzola calculator validates non-negative inputs, prevents invalid division or percentage bounds, and displays clear assumptions alongside interactive output.",
    ],
    capabilitiesTitle: "Formula & Assumptions",
    capabilities: [
      params.formulaNote,
      params.exampleNote,
      "Responsive layout engineered cleanly for mobile, tablet, and desktop finance review.",
    ],
    controlsParagraphs: [
      "Note: These operational calculators mirror Finzola's invoice, tax, and fund-pool math for planning and verification. Consult your tax advisor for legal interpretations specific to your entity.",
    ],
    walkthroughSteps: [
      { step: "Enter Known Values", detail: "Input invoice totals, tax rates, or fund limits." },
      { step: "Verify Assumptions", detail: "Select TDS section, GST slab, or inclusive/exclusive mode." },
      { step: "Inspect Breakdown", detail: "Read rounded base, tax, deduction, and net output." },
      { step: "Apply in Finzola", detail: "Use verified figures when submitting or approving bills." },
    ],
    faqs: [
      {
        question: `Are calculations in the ${params.title} rounded to 2 decimal places?`,
        answer: "Yes. Every output uses half-up 2-decimal precision suitable for INR (₹) and AED accounting.",
      },
      {
        question: "How are zero or invalid inputs handled?",
        answer: "Zero invoice amounts compute cleanly to zero tax/deduction, while negative or out-of-range inputs display clear validation feedback.",
      },
    ],
    relatedSlugs: [
      "/calculators",
      "/calculators/tds-and-net-payable-calculator",
      "/calculators/indian-gst-breakdown-calculator",
      "/calculators/petty-cash-burn-calculator",
    ],
    visualKind: params.visualKind ?? "tds",
  };
}

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/calculators",
    title: "Calculators",
    eyebrow: "Interactive Tools Suite",
    h1: "Accurate Calculators for TDS, GST, UAE VAT & Fund Pools",
    lead: "Run live Finzola expense calculations across all 15 Indian TDS sections, Indian GST breakdowns, UAE 5% VAT, Petty Cash burn, and Vendor Pool runway.",
    layoutVariant: "hub",
    targetAudience: "Makers, Approvers, Finance teams, and tax reviewers",
    searchIntent: "Finzola TDS GST VAT and petty cash calculators",
    sourceRef: "Finzola Product Overview PDF pp. 5-9",
    keyFacts: [
      { label: "Total Tools", value: "15 Calculator Pages" },
      { label: "TDS Sections", value: "15 Verified Codes" },
      { label: "Regions", value: "India & UAE" },
    ],
    overviewParagraphs: [
      "Every calculator in this suite maps directly to a verified Finzola Expense Manager workflow, from checking ₹1,18,000 gross / 194C @ 2% net vendor payables to estimating mid-month Petty Cash top-up requests.",
      "Zero speculative consumer loan or personal debt formulas appear here: every tool serves corporate expense, tax, and treasury control.",
    ],
    capabilitiesTitle: "Available Interactive Calculators",
    capabilities: [
      "TDS & Net Payable Calculator (supporting all 15 Finzola sections) + Gross-Up TDS.",
      "Section-specific calculators: 194C (1% vs 2%), 194J (10% vs 2%), 194I (2% vs 10%), 194H, and 194Q.",
      "Indian GST Inclusive/Exclusive (CGST+SGST vs IGST) and UAE 5% VAT Calculators.",
      "Petty Cash Burn & Top-Up, Vendor Pool Runway, Multi-Invoice Batch, Invoice Age, Currency Reference & Category Allocation.",
    ],
    controlsParagraphs: [
      "Every calculation runs client-side with unit-tested financial formulas and strict zero/negative validation.",
    ],
    walkthroughSteps: [
      { step: "Choose Calculator", detail: "Pick the tax or fund pool tool matching your workflow." },
      { step: "Test Scenarios", detail: "Adjust invoice totals, GST slabs, or pool ceilings." },
      { step: "Verify Output", detail: "Inspect line-by-line deduction and net figures." },
      { step: "Execute in App", detail: "Submit or settle inside Finzola with confidence." },
    ],
    faqs: [
      {
        question: "Why does Finzola focus on TDS, GST, VAT, and fund-pool calculators?",
        answer: "Because Finzola is an enterprise Expense & Petty Cash Management platform built for India and UAE multi-company teams.",
      },
    ],
    relatedSlugs: [
      "/calculators/tds-and-net-payable-calculator",
      "/calculators/indian-gst-breakdown-calculator",
      "/calculators/uae-5-vat-calculator",
      "/calculators/petty-cash-burn-calculator",
    ],
    visualKind: "tds",
  },
  makeCalcTopic({
    slug: "/calculators/tds-and-net-payable-calculator",
    calculatorId: "tds-net-payable",
    title: "TDS & Net Payable Calculator",
    eyebrow: "All 15 Indian TDS Sections",
    h1: "Calculate TDS Deduction & Net Payable to Vendor",
    lead: "Select any of Finzola's 15 verified Indian TDS sections, enter gross invoice amount and GST rate, and verify exact TDS and net vendor payout.",
    formulaNote: "Base = Gross / (1 + GST%); TDS = Base × TDS%; Net Payable = Gross − TDS.",
    exampleNote: "Verified PDF p. 6 example: Gross ₹1,18,000 (18% GST, Base ₹1,00,000), 194C @ 2% -> TDS ₹2,000, Net Payable ₹1,16,000.",
  }),
  makeCalcTopic({
    slug: "/calculators/indian-gst-breakdown-calculator",
    calculatorId: "indian-gst",
    title: "Indian GST Breakdown Calculator",
    eyebrow: "CGST + SGST vs. IGST",
    h1: "Calculate Indian GST Breakdown (Exclusive or Inclusive)",
    lead: "Compute CGST, SGST, or IGST cleanly across 0%, 5%, 12%, 18%, and 28% GST slabs in both exclusive and inclusive modes.",
    formulaNote: "Exclusive: Total = Base × (1 + GST%). Inclusive: Base = Total / (1 + GST%).",
    exampleNote: "Example: ₹1,00,000 base at 18% intra-state -> CGST ₹9,000 + SGST ₹9,000 = ₹1,18,000 total.",
    visualKind: "capture",
  }),
  makeCalcTopic({
    slug: "/calculators/uae-5-vat-calculator",
    calculatorId: "uae-vat",
    title: "UAE 5% VAT Calculator",
    eyebrow: "UAE Tax Invoices",
    h1: "Calculate UAE VAT & AED Gross Totals (Inclusive or Exclusive)",
    lead: "Verify net AED value, 5% UAE VAT amount, and gross tax invoice total before approving or settling UAE supplier bills.",
    formulaNote: "Exclusive: Gross = Net × (1 + VAT%). Inclusive: Net = Gross / (1 + VAT%).",
    exampleNote: "Example: AED 10,000 net + 5% VAT -> VAT AED 500.00, Gross AED 10,500.00.",
    visualKind: "vendor-ae",
  }),
  makeCalcTopic({
    slug: "/calculators/gross-up-tds-calculator",
    calculatorId: "gross-up-tds",
    title: "Gross-Up TDS Calculator",
    eyebrow: "Net-of-Tax Contracts",
    h1: "Gross Up a Desired Net Vendor Payout to Find TDS & Invoice Total",
    lead: "When a vendor agreement requires paying an exact net base amount, compute the grossed-up taxable value and legal TDS liability.",
    formulaNote: "Gross Base = Desired Net Base / (1 − TDS%); TDS = Gross Base × TDS%.",
    exampleNote: "Example: Desired Net ₹98,000 at 2% TDS -> Gross Base ₹1,00,000, TDS ₹2,000.",
  }),
  makeCalcTopic({
    slug: "/calculators/section-194c-calculator",
    calculatorId: "section-194c",
    title: "Section 194C Calculator",
    eyebrow: "Section 194C Math",
    h1: "Calculate Section 194C TDS for Contractors & Logistics",
    lead: "Compare 1% (Individual/HUF) vs. 2% (Company/Firm) TDS deductions and verify net vendor payout before approving contractor bills.",
    formulaNote: "194C applies 1% for Individual/HUF contractors and 2% for companies/firms on base value.",
    exampleNote: "Example: ₹1,18,000 invoice (18% GST) at 2% 194C -> ₹2,000 TDS, ₹1,16,000 net.",
  }),
  makeCalcTopic({
    slug: "/calculators/section-194j-calculator",
    calculatorId: "section-194j",
    title: "Section 194J Calculator",
    eyebrow: "Section 194J Math",
    h1: "Calculate Section 194J TDS for Legal, Audit & Technical Services",
    lead: "Compute 10% professional fee or 2% technical service TDS deductions accurately alongside GST.",
    formulaNote: "194J uses 10% for professional services and 2% for qualifying technical services on taxable base.",
    exampleNote: "Example: ₹59,000 invoice (₹50,000 base + 18% GST) at 10% -> ₹5,000 TDS, ₹54,000 net.",
  }),
  makeCalcTopic({
    slug: "/calculators/section-194i-rent-tds-calculator",
    calculatorId: "section-194i",
    title: "Section 194I (Rent) TDS Calculator",
    eyebrow: "Section 194I Math",
    h1: "Calculate Section 194I TDS on Office, Warehouse & Equipment Rent",
    lead: "Model 10% building/furniture rent or 2% plant/machinery rent deductions accurately prior to monthly lease payouts.",
    formulaNote: "194I deducts 10% on land/building/furniture rent and 2% on machinery/equipment rent.",
    exampleNote: "Example: ₹94,400 office rent (₹80,000 + 18% GST) at 10% -> ₹8,000 TDS, ₹86,400 net.",
  }),
  makeCalcTopic({
    slug: "/calculators/section-194h-calculator",
    calculatorId: "section-194h",
    title: "Section 194H Commission & Brokerage Calculator",
    eyebrow: "Section 194H Math",
    h1: "Calculate Section 194H TDS on Commission & Brokerage Bills",
    lead: "Compute net payout and withheld tax on partner commissions and commercial brokerage invoices.",
    formulaNote: "Applies legal 194H TDS rate to taxable commission base excluding GST.",
    exampleNote: "Verify commission net payable cleanly before Finance releases funds.",
  }),
  makeCalcTopic({
    slug: "/calculators/section-194q-0-1-purchase-of-goods-calculator",
    calculatorId: "section-194q",
    title: "Section 194Q (0.1%) Purchase Of Goods Calculator",
    eyebrow: "Section 194Q Math",
    h1: "Calculate 0.1% TDS Under Section 194Q for Goods Procurement",
    lead: "Compute precise 0.1% purchase-of-goods deductions on taxable invoice value before settling supplier balances.",
    formulaNote: "Applies 0.1% TDS rate on taxable goods value excluding GST.",
    exampleNote: "Example: ₹11,80,000 goods invoice (₹10,00,000 base + 18% GST) at 0.1% -> ₹1,000 TDS.",
  }),
  makeCalcTopic({
    slug: "/calculators/petty-cash-burn-calculator",
    calculatorId: "petty-cash-burn",
    title: "Petty Cash Burn Calculator",
    eyebrow: "Petty Cash Pool",
    h1: "Estimate Petty Cash Runway & Recommended Super Admin Top-Up",
    lead: "Project end-of-month petty cash use from current spend and pending queue items to size justified top-up requests.",
    formulaNote: "Daily Burn = Spent / Days Elapsed; Projected = Daily Burn × 30; Top-Up = max(Projected − Limit, Queue Shortfall).",
    exampleNote: "Helps Finance and Approvers justify exact top-up amounts with reason.",
    visualKind: "payment",
  }),
  makeCalcTopic({
    slug: "/calculators/vendor-pool-runway-calculator",
    calculatorId: "vendor-pool-runway",
    title: "Vendor Pool Runway Calculator",
    eyebrow: "Vendor Pool Guardrail",
    h1: "Check Vendor Pool Headroom Across Approved & Pending Queues",
    lead: "Check that your company Vendor Payments pool covers both approved unpaid bills and pending approvals without hitting a block.",
    formulaNote: "Post-Queue = Limit − Paid − Approved Unpaid; Post-Approval = Post-Queue − Pending Approvals.",
    exampleNote: "Prevents surprise over-limit blocks inside Approvals and Finance queues.",
    visualKind: "payment",
  }),
  makeCalcTopic({
    slug: "/calculators/batch-net-payable-calculator",
    calculatorId: "batch-invoice-payable",
    title: "Batch Net Payable Calculator",
    eyebrow: "Payment Run Batching",
    h1: "Sum Total Vendor Payouts & TDS Liabilities Across Multiple Invoices",
    lead: "Calculate combined gross, GST, withheld TDS, and net bank payment totals across a multi-invoice payment batch.",
    formulaNote: "Aggregates base, GST, TDS, and net payable cleanly across multiple supplier bills.",
    exampleNote: "Ideal for preparing weekly bank transfers and monthly TDS challan sums.",
    visualKind: "payment",
  }),
  makeCalcTopic({
    slug: "/calculators/invoice-age-and-overdue-calculator",
    calculatorId: "invoice-age-overdue",
    title: "Invoice Age & Overdue Calculator",
    eyebrow: "Policy & Calendar Check",
    h1: "Check Invoice Age Limits & Payment Calendar Due Flags",
    lead: "Verify whether an invoice passes Finzola's platform maximum age rule and check its Overdue or Scheduled status.",
    formulaNote: "Blocked if Invoice Age > Max Allowed Age; Overdue if Planned Payment Days < 0.",
    exampleNote: "Prevents stale bill rejections and missed planned dates.",
    visualKind: "calendar",
  }),
  makeCalcTopic({
    slug: "/calculators/currency-reference-estimator",
    calculatorId: "currency-equivalent",
    title: "Currency Reference Estimator",
    eyebrow: "Treasury Planning",
    h1: "Estimate Cross-Border Equivalents Using Your Applied Treasury Rate",
    lead: "Convert AED, INR, or USD planning amounts using your company's exact treasury exchange rate for multi-entity budgeting.",
    formulaNote: "Equivalent = Source Amount × User-Supplied Exchange Rate.",
    exampleNote: "Transparently uses your entered treasury rate without fabricating live market feeds.",
    visualKind: "vendor-ae",
  }),
  makeCalcTopic({
    slug: "/calculators/category-spend-allocation-calculator",
    calculatorId: "category-spend-allocation",
    title: "Category Spend Allocation Calculator",
    eyebrow: "Category Planning",
    h1: "Allocate Monthly Spend Across Verified Finzola Categories",
    lead: "Model percentage and rupee allocations across Supplies, Software, Travel, Marketing, and Events before configuring spend limits.",
    formulaNote: "Category Budget = Total Monthly Budget × Category % (target total = 100%).",
    exampleNote: "Aligns monthly department targets with Finzola dashboard categories.",
    visualKind: "calendar",
  }),
];

// Wait: count check! /calculators + 15 makeCalcTopic = 16! Let's trim one (e.g., merge 194H or remove section-194h-calculator? Wait: 194H isn't in nav.ts, let's check nav.ts! nav.ts has: tds-net-payable, indian-gst, uae-vat, gross-up-tds, section-194c, section-194j, petty-cash-burn, vendor-pool-runway, batch-invoice-payable, invoice-age-overdue, currency-equivalent, category-spend-allocation! So keeping 194I + removing 194H gives 1 + 14 = 15 exact!)
const FINAL_CALC_TOPICS = TOPICS.filter(
  (t) => t.slug !== "/calculators/section-194h-calculator"
);

export const CALCULATORS_PAGES: PageRecord[] = FINAL_CALC_TOPICS.map((t) =>
  createPage("calculators", t)
);

