import assert from "node:assert/strict";
import {
  calculateTdsPayable,
  calculateGstBreakdown,
  calculateUaeVat,
  calculatePettyCashPool,
  calculateVendorPoolRunway,
  calculateGrossUpTds,
  calculateBatchPayables,
  calculateInvoiceAgeStatus,
  calculateCurrencyEquivalent,
} from "../src/lib/calculators";

console.log("=== VERIFYING FINZOLA FINANCIAL & TAX CALCULATORS ===");

// 1. PDF Page 6 exact TDS example: Gross ₹1,18,000 (18% GST -> Base ₹1,00,000), 194C @ 2% -> TDS ₹2,000, Net ₹1,16,000
const pdfEx = calculateTdsPayable({
  grossAmount: 118000,
  gstRatePercent: 18,
  tdsRatePercent: 2,
});
assert.equal(pdfEx.valid, true);
assert.equal(pdfEx.baseAmount, 100000);
assert.equal(pdfEx.gstAmount, 18000);
assert.equal(pdfEx.tdsAmount, 2000);
assert.equal(pdfEx.netPayable, 116000);

// Zero value check
const zeroTds = calculateTdsPayable({ grossAmount: 0, gstRatePercent: 18, tdsRatePercent: 10 });
assert.equal(zeroTds.valid, true);
assert.equal(zeroTds.netPayable, 0);

// Invalid negative check
const negTds = calculateTdsPayable({ grossAmount: -500, gstRatePercent: 18, tdsRatePercent: 2 });
assert.equal(negTds.valid, false);

// 2. Indian GST Exclusive & Inclusive
const gstExcl = calculateGstBreakdown({ amount: 100000, gstRatePercent: 18, mode: "exclusive", supplyType: "intrastate" });
assert.equal(gstExcl.cgst, 9000);
assert.equal(gstExcl.sgst, 9000);
assert.equal(gstExcl.totalAmount, 118000);

const gstIncl = calculateGstBreakdown({ amount: 118000, gstRatePercent: 18, mode: "inclusive", supplyType: "interstate" });
assert.equal(gstIncl.baseAmount, 100000);
assert.equal(gstIncl.igst, 18000);

// 3. UAE 5% VAT
const uaeExcl = calculateUaeVat({ amount: 10000, vatRatePercent: 5, mode: "exclusive" });
assert.equal(uaeExcl.vatAmount, 500);
assert.equal(uaeExcl.grossAmount, 10500);

const uaeIncl = calculateUaeVat({ amount: 10500, vatRatePercent: 5, mode: "inclusive" });
assert.equal(uaeIncl.netAmount, 10000);
assert.equal(uaeIncl.vatAmount, 500);

// 4. Gross-Up TDS
const grossUp = calculateGrossUpTds({ desiredNetBase: 98000, tdsRatePercent: 2, gstRatePercent: 18 });
assert.equal(grossUp.grossBase, 100000);
assert.equal(grossUp.tdsToDeposit, 2000);
assert.equal(grossUp.totalInvoice, 118000);

// 5. Petty Cash Burn & Top-Up
const pc = calculatePettyCashPool({
  monthlyLimit: 100000,
  spentSoFar: 60000,
  pendingInQueue: 15000,
  daysElapsed: 15,
  totalDaysInMonth: 30,
});
assert.equal(pc.availableBalance, 40000);
assert.equal(pc.afterQueueBalance, 25000);
assert.equal(pc.dailyBurnRate, 4000);
assert.equal(pc.projectedMonthSpend, 120000);
assert.equal(pc.recommendedTopUp, 20000);

// 6. Vendor Pool Runway
const vp = calculateVendorPoolRunway({
  poolLimit: 1000000,
  paidThisCycle: 600000,
  approvedUnpaidQueue: 300000,
  pendingApprovalAmount: 250000,
});
assert.equal(vp.remainingPool, 400000);
assert.equal(vp.postQueueBalance, 100000);
assert.equal(vp.willBlockQueue, false);
assert.equal(vp.additionalAllocationNeeded, 150000);

// 7. Batch Payables
const batch = calculateBatchPayables([
  { invoiceTotal: 118000, gstPercent: 18, tdsPercent: 2 },
  { invoiceTotal: 59000, gstPercent: 18, tdsPercent: 10 },
]);
assert.equal(batch.totalGross, 177000);
assert.equal(batch.totalTds, 7000);
assert.equal(batch.totalNet, 170000);

// 8. Invoice Age & Calendar
const age = calculateInvoiceAgeStatus({ invoiceAgeDays: 50, maxAllowedAgeDays: 45, plannedPaymentDaysFromNow: -3 });
assert.equal(age.blockedByAgePolicy, true);
assert.equal(age.calendarStatus, "Overdue on Payment Calendar");

// 9. Currency Equivalent
const fx = calculateCurrencyEquivalent({ amount: 1000, rateToTarget: 22.9 });
assert.equal(fx.converted, 22900);

console.log("ALL 9 CALCULATOR FORMULA SUITES PASSED!");

