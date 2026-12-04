export interface TdsSectionDef {
  code: string;
  label: string;
  description: string;
  defaultRate: number;
  alternateRate?: number;
  notes: string;
}

export const TDS_SECTIONS: TdsSectionDef[] = [
  {
    code: "194C",
    label: "Section 194C, Contractor Payments",
    description: "Payments to resident contractors and sub-contractors.",
    defaultRate: 2,
    alternateRate: 1,
    notes: "1% for Individual/HUF contractors; 2% for companies/firms.",
  },
  {
    code: "194J",
    label: "Section 194J, Professional & Technical Fees",
    description: "Fees for professional, legal, audit, consulting, or technical services.",
    defaultRate: 10,
    alternateRate: 2,
    notes: "10% standard professional fees; 2% for technical services / call centers.",
  },
  {
    code: "194I",
    label: "Section 194I, Rent",
    description: "Rent paid for land, building, office space, furniture, or machinery.",
    defaultRate: 10,
    alternateRate: 2,
    notes: "10% for land/building/furniture; 2% for plant, machinery, or equipment.",
  },
  {
    code: "194H",
    label: "Section 194H, Commission & Brokerage",
    description: "Sales commissions and brokerage fees.",
    defaultRate: 2,
    notes: "Applicable on commission or brokerage payouts.",
  },
  {
    code: "194A",
    label: "Section 194A, Interest Other Than Securities",
    description: "Interest payouts other than interest on securities.",
    defaultRate: 10,
    notes: "Standard resident interest deduction rate.",
  },
  {
    code: "194Q",
    label: "Section 194Q, Purchase of Goods",
    description: "Purchase of goods exceeding legal turnover and value thresholds.",
    defaultRate: 0.1,
    notes: "0.1% on purchase value above threshold.",
  },
  {
    code: "194O",
    label: "Section 194O, E-Commerce Transactions",
    description: "Payments made through e-commerce platforms.",
    defaultRate: 0.1,
    notes: "Standard e-commerce participant deduction rate.",
  },
  {
    code: "195",
    label: "Section 195, Payments to Non-Residents",
    description: "Remittances and service payments to non-resident vendors.",
    defaultRate: 20,
    alternateRate: 10,
    notes: "Rate depends on payment nature and DTAA applicability.",
  },
  {
    code: "194IA",
    label: "Section 194IA, Sale of Immovable Property",
    description: "Consideration for transfer of immovable property.",
    defaultRate: 1,
    notes: "1% on property consideration.",
  },
  {
    code: "194D",
    label: "Section 194D, Insurance Commission",
    description: "Commission paid for soliciting or procuring insurance business.",
    defaultRate: 5,
    alternateRate: 2,
    notes: "5% or legal applicable rate.",
  },
  {
    code: "194R",
    label: "Section 194R, Benefits & Perquisites",
    description: "Value of benefits or perquisites arising from business or profession.",
    defaultRate: 10,
    notes: "10% on benefit or perquisite value.",
  },
  {
    code: "192",
    label: "Section 192, Salary",
    description: "Tax deducted on employee salary based on applicable slab.",
    defaultRate: 10,
    notes: "Slab-based effective monthly TDS percentage.",
  },
  {
    code: "192A",
    label: "Section 192A, PF Withdrawals",
    description: "Premature taxable withdrawal from Employees' Provident Fund.",
    defaultRate: 10,
    notes: "10% with PAN.",
  },
  {
    code: "194",
    label: "Section 194, TDS on Dividend",
    description: "Dividend distributions to resident shareholders.",
    defaultRate: 10,
    notes: "10% on dividend payout.",
  },
  {
    code: "194B",
    label: "Section 194B, Lottery & Prize Winnings",
    description: "Winnings from lotteries, crossword puzzles, or games.",
    defaultRate: 30,
    notes: "Flat 30% deduction.",
  },
];

export function round2(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function formatINR(n: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(round2(n));
}

export function formatAED(n: number): string {
  return `AED ${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(round2(n))}`;
}

export interface TdsCalculationResult {
  grossAmount: number;
  baseAmount: number;
  gstAmount: number;
  tdsRate: number;
  tdsAmount: number;
  netPayable: number;
  valid: boolean;
  error?: string;
}

/**
 * Calculates Indian TDS and net payable matching Finzola's invoice-to-payment workflow.
 * Note: Under Indian GST & TDS rules, TDS applies to the base invoice value (excluding GST).
 * When baseAmount differs from grossAmount, TDS is deducted on baseAmount and subtracted from grossAmount.
 */
export function calculateTdsPayable(params: {
  grossAmount: number;
  gstRatePercent?: number;
  tdsRatePercent: number;
  applyTdsOnGross?: boolean;
}): TdsCalculationResult {
  const { grossAmount, gstRatePercent = 0, tdsRatePercent, applyTdsOnGross = false } = params;

  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    return {
      grossAmount: 0,
      baseAmount: 0,
      gstAmount: 0,
      tdsRate: tdsRatePercent,
      tdsAmount: 0,
      netPayable: 0,
      valid: false,
      error: "Invoice amount must be zero or positive.",
    };
  }
  if (!Number.isFinite(tdsRatePercent) || tdsRatePercent < 0 || tdsRatePercent > 100) {
    return {
      grossAmount,
      baseAmount: grossAmount,
      gstAmount: 0,
      tdsRate: 0,
      tdsAmount: 0,
      netPayable: grossAmount,
      valid: false,
      error: "TDS rate must be between 0% and 100%.",
    };
  }
  if (!Number.isFinite(gstRatePercent) || gstRatePercent < 0 || gstRatePercent > 100) {
    return {
      grossAmount,
      baseAmount: grossAmount,
      gstAmount: 0,
      tdsRate: tdsRatePercent,
      tdsAmount: 0,
      netPayable: grossAmount,
      valid: false,
      error: "GST rate must be between 0% and 100%.",
    };
  }

  const baseAmount =
    gstRatePercent > 0 ? round2(grossAmount / (1 + gstRatePercent / 100)) : round2(grossAmount);
  const gstAmount = round2(grossAmount - baseAmount);
  const taxableBase = applyTdsOnGross ? round2(grossAmount) : baseAmount;
  const tdsAmount = round2((taxableBase * tdsRatePercent) / 100);
  const netPayable = round2(Math.max(0, grossAmount - tdsAmount));

  return {
    grossAmount: round2(grossAmount),
    baseAmount,
    gstAmount,
    tdsRate: tdsRatePercent,
    tdsAmount,
    netPayable,
    valid: true,
  };
}

/**
 * Indian GST Inclusive / Exclusive breakdown
 */
export function calculateGstBreakdown(params: {
  amount: number;
  gstRatePercent: number;
  mode: "exclusive" | "inclusive";
  supplyType: "intrastate" | "interstate";
}) {
  const { amount, gstRatePercent, mode, supplyType } = params;
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(gstRatePercent) || gstRatePercent < 0) {
    return { valid: false, error: "Enter valid non-negative numbers.", baseAmount: 0, gstAmount: 0, cgst: 0, sgst: 0, igst: 0, totalAmount: 0 };
  }
  const baseAmount =
    mode === "exclusive" ? round2(amount) : round2(amount / (1 + gstRatePercent / 100));
  const totalAmount =
    mode === "exclusive" ? round2(baseAmount * (1 + gstRatePercent / 100)) : round2(amount);
  const gstAmount = round2(totalAmount - baseAmount);
  const cgst = supplyType === "intrastate" ? round2(gstAmount / 2) : 0;
  const sgst = supplyType === "intrastate" ? round2(gstAmount - cgst) : 0;
  const igst = supplyType === "interstate" ? gstAmount : 0;

  return {
    valid: true,
    baseAmount,
    gstAmount,
    cgst,
    sgst,
    igst,
    totalAmount,
  };
}

/**
 * UAE VAT (default 5%) Inclusive / Exclusive breakdown
 */
export function calculateUaeVat(params: {
  amount: number;
  vatRatePercent?: number;
  mode: "exclusive" | "inclusive";
}) {
  const { amount, vatRatePercent = 5, mode } = params;
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(vatRatePercent) || vatRatePercent < 0) {
    return { valid: false, error: "Amount and VAT rate must be non-negative.", netAmount: 0, vatAmount: 0, grossAmount: 0 };
  }
  const netAmount =
    mode === "exclusive" ? round2(amount) : round2(amount / (1 + vatRatePercent / 100));
  const grossAmount =
    mode === "exclusive" ? round2(netAmount * (1 + vatRatePercent / 100)) : round2(amount);
  const vatAmount = round2(grossAmount - netAmount);
  return { valid: true, netAmount, vatAmount, grossAmount };
}

/**
 * Petty Cash Monthly Pool Burn & Top-Up Estimator
 */
export function calculatePettyCashPool(params: {
  monthlyLimit: number;
  spentSoFar: number;
  pendingInQueue: number;
  daysElapsed: number;
  totalDaysInMonth?: number;
}) {
  const { monthlyLimit, spentSoFar, pendingInQueue, daysElapsed, totalDaysInMonth = 30 } = params;
  if (
    monthlyLimit < 0 ||
    spentSoFar < 0 ||
    pendingInQueue < 0 ||
    daysElapsed <= 0 ||
    totalDaysInMonth <= 0
  ) {
    return {
      valid: false,
      error: "Limits and amounts must be non-negative, and elapsed days must be at least 1.",
      availableBalance: 0,
      afterQueueBalance: 0,
      dailyBurnRate: 0,
      projectedMonthSpend: 0,
      recommendedTopUp: 0,
      blockedByPool: false,
    };
  }

  const availableBalance = round2(monthlyLimit - spentSoFar);
  const afterQueueBalance = round2(availableBalance - pendingInQueue);
  const dailyBurnRate = round2(spentSoFar / daysElapsed);
  const projectedMonthSpend = round2(dailyBurnRate * totalDaysInMonth);
  const shortfallFromProjected = Math.max(0, projectedMonthSpend - monthlyLimit);
  const shortfallFromQueue = Math.max(0, -afterQueueBalance);
  const recommendedTopUp = round2(Math.max(shortfallFromProjected, shortfallFromQueue));

  return {
    valid: true,
    availableBalance,
    afterQueueBalance,
    dailyBurnRate,
    projectedMonthSpend,
    recommendedTopUp,
    blockedByPool: afterQueueBalance < 0,
  };
}

/**
 * Vendor Payments Pool Runway & Queue Check
 */
export function calculateVendorPoolRunway(params: {
  poolLimit: number;
  paidThisCycle: number;
  approvedUnpaidQueue: number;
  pendingApprovalAmount: number;
}) {
  const { poolLimit, paidThisCycle, approvedUnpaidQueue, pendingApprovalAmount } = params;
  if (poolLimit < 0 || paidThisCycle < 0 || approvedUnpaidQueue < 0 || pendingApprovalAmount < 0) {
    return {
      valid: false,
      error: "All amounts must be zero or positive.",
      remainingPool: 0,
      postQueueBalance: 0,
      postApprovalBalance: 0,
      willBlockQueue: false,
      additionalAllocationNeeded: 0,
    };
  }
  const remainingPool = round2(poolLimit - paidThisCycle);
  const postQueueBalance = round2(remainingPool - approvedUnpaidQueue);
  const postApprovalBalance = round2(postQueueBalance - pendingApprovalAmount);
  return {
    valid: true,
    remainingPool,
    postQueueBalance,
    postApprovalBalance,
    willBlockQueue: postQueueBalance < 0,
    additionalAllocationNeeded: round2(Math.max(0, -postApprovalBalance)),
  };
}

/**
 * Gross-Up TDS Calculator: when vendor insists on receiving an exact net amount
 * Net = Gross - (Gross * r) => Gross = Net / (1 - r) (assuming GST=0 or applied separately)
 */
export function calculateGrossUpTds(params: {
  desiredNetBase: number;
  tdsRatePercent: number;
  gstRatePercent?: number;
}) {
  const { desiredNetBase, tdsRatePercent, gstRatePercent = 0 } = params;
  if (desiredNetBase < 0 || tdsRatePercent < 0 || tdsRatePercent >= 100 || gstRatePercent < 0) {
    return {
      valid: false,
      error: "Enter non-negative amounts and a TDS rate below 100%.",
      grossBase: 0,
      gstAmount: 0,
      totalInvoice: 0,
      tdsToDeposit: 0,
      netVendorReceives: 0,
    };
  }
  const rate = tdsRatePercent / 100;
  const grossBase = round2(desiredNetBase / (1 - rate));
  const tdsToDeposit = round2(grossBase * rate);
  const gstAmount = round2((grossBase * gstRatePercent) / 100);
  const totalInvoice = round2(grossBase + gstAmount);
  const netVendorReceives = round2(totalInvoice - tdsToDeposit);
  return {
    valid: true,
    grossBase,
    gstAmount,
    totalInvoice,
    tdsToDeposit,
    netVendorReceives,
  };
}

/**
 * Multi-Invoice Batch Net Payable & TDS Summary
 */
export function calculateBatchPayables(
  items: { invoiceTotal: number; gstPercent: number; tdsPercent: number }[]
) {
  let totalGross = 0;
  let totalBase = 0;
  let totalGst = 0;
  let totalTds = 0;
  let totalNet = 0;

  for (const item of items) {
    const res = calculateTdsPayable({
      grossAmount: item.invoiceTotal,
      gstRatePercent: item.gstPercent,
      tdsRatePercent: item.tdsPercent,
    });
    if (!res.valid) continue;
    totalGross += res.grossAmount;
    totalBase += res.baseAmount;
    totalGst += res.gstAmount;
    totalTds += res.tdsAmount;
    totalNet += res.netPayable;
  }

  return {
    totalGross: round2(totalGross),
    totalBase: round2(totalBase),
    totalGst: round2(totalGst),
    totalTds: round2(totalTds),
    totalNet: round2(totalNet),
  };
}

/**
 * Invoice Age & Overdue Calendar Estimator
 */
export function calculateInvoiceAgeStatus(params: {
  invoiceAgeDays: number;
  maxAllowedAgeDays: number;
  plannedPaymentDaysFromNow: number;
}) {
  const { invoiceAgeDays, maxAllowedAgeDays, plannedPaymentDaysFromNow } = params;
  if (invoiceAgeDays < 0 || maxAllowedAgeDays <= 0) {
    return {
      valid: false,
      error: "Invoice age must be non-negative and maximum age limit must be positive.",
      blockedByAgePolicy: false,
      daysRemainingBeforeBlock: 0,
      calendarStatus: "Invalid",
    };
  }
  const blockedByAgePolicy = invoiceAgeDays > maxAllowedAgeDays;
  const daysRemainingBeforeBlock = Math.max(0, maxAllowedAgeDays - invoiceAgeDays);
  const calendarStatus =
    plannedPaymentDaysFromNow < 0
      ? "Overdue on Payment Calendar"
      : plannedPaymentDaysFromNow === 0
      ? "Due Today"
      : "Scheduled";

  return {
    valid: true,
    blockedByAgePolicy,
    daysRemainingBeforeBlock,
    calendarStatus,
  };
}

/**
 * Currency Equivalent Estimator (User-specified exchange rate, no fake live FX claim)
 */
export function calculateCurrencyEquivalent(params: {
  amount: number;
  rateToTarget: number;
}) {
  const { amount, rateToTarget } = params;
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(rateToTarget) || rateToTarget <= 0) {
    return { valid: false, error: "Amount must be non-negative and rate must be greater than zero.", converted: 0 };
  }
  return { valid: true, converted: round2(amount * rateToTarget) };
}

