"use client";

import React, { useMemo, useState } from "react";
import { Calculator, AlertCircle, CheckCircle2, Info } from "lucide-react";
import {
  TDS_SECTIONS,
  calculateBatchPayables,
  calculateCurrencyEquivalent,
  calculateGrossUpTds,
  calculateGstBreakdown,
  calculateInvoiceAgeStatus,
  calculatePettyCashPool,
  calculateTdsPayable,
  calculateUaeVat,
  calculateVendorPoolRunway,
  formatAED,
  formatINR,
  round2,
} from "@/lib/calculators";

function NumberInput({
  id,
  label,
  value,
  onChange,
  min = 0,
  step = "any",
  suffix,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  min?: number;
  step?: string;
  suffix?: string;
}) {
  return (
    <label htmlFor={id} className="block space-y-1.5">
      <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
        {label}
      </span>
      <div className="relative">
        <input
          id={id}
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold text-[var(--ink)] focus:outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--ring)] tabular-nums"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[var(--ink-mute)]">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

function ResultRow({
  label,
  value,
  highlight = false,
  tone = "default",
}: {
  label: string;
  value: string;
  highlight?: boolean;
  tone?: "default" | "danger" | "brand" | "success";
}) {
  const colorClass =
    tone === "danger"
      ? "text-rose-700 dark:text-rose-400"
      : tone === "brand"
      ? "text-[var(--brand)]"
      : tone === "success"
      ? "text-emerald-700 dark:text-emerald-400"
      : "text-[var(--ink)]";

  return (
    <div
      className={`flex items-center justify-between gap-4 py-2.5 ${
        highlight ? "border-t border-[var(--line)] pt-3 mt-1" : ""
      }`}
    >
      <span className={highlight ? "font-bold text-sm text-[var(--ink)]" : "text-sm text-[var(--ink-mute)]"}>
        {label}
      </span>
      <span className={`tabular-nums font-extrabold ${highlight ? "text-lg" : "text-sm"} ${colorClass}`}>
        {value}
      </span>
    </div>
  );
}

export function CalculatorWorkspace({ calculatorId = "tds-net-payable" }: { calculatorId?: string }) {
  // Common states for various calculators
  const defaultSection =
    calculatorId === "section-194c"
      ? "194C"
      : calculatorId === "section-194j"
      ? "194J"
      : calculatorId === "section-194i"
      ? "194I"
      : calculatorId === "section-194h"
      ? "194H"
      : calculatorId === "section-194q"
      ? "194Q"
      : calculatorId === "section-195"
      ? "195"
      : "194C";

  const initialTdsDef = TDS_SECTIONS.find((s) => s.code === defaultSection) || TDS_SECTIONS[0];

  const [sectionCode, setSectionCode] = useState(defaultSection);
  const [grossAmount, setGrossAmount] = useState("118000");
  const [gstRate, setGstRate] = useState("18");
  const [tdsRate, setTdsRate] = useState(String(initialTdsDef.defaultRate));
  const [gstMode, setGstMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [supplyType, setSupplyType] = useState<"intrastate" | "interstate">("intrastate");

  // UAE VAT
  const [uaeAmount, setUaeAmount] = useState("10000");
  const [uaeVatRate, setUaeVatRate] = useState("5");
  const [uaeMode, setUaeMode] = useState<"exclusive" | "inclusive">("exclusive");

  // Petty Cash
  const [monthlyLimit, setMonthlyLimit] = useState("100000");
  const [spentSoFar, setSpentSoFar] = useState("62000");
  const [pendingQueue, setPendingQueue] = useState("18000");
  const [daysElapsed, setDaysElapsed] = useState("15");

  // Vendor Pool
  const [poolLimit, setPoolLimit] = useState("2500000");
  const [paidCycle, setPaidCycle] = useState("1450000");
  const [approvedUnpaid, setApprovedUnpaid] = useState("680000");
  const [pendingApproval, setPendingApproval] = useState("520000");

  // Batch invoices
  const [batchRows, setBatchRows] = useState([
    { label: "Northline Logistics (194C)", invoiceTotal: "118000", gstPercent: "18", tdsPercent: "2" },
    { label: "Advisory Studio (194J)", invoiceTotal: "59000", gstPercent: "18", tdsPercent: "10" },
    { label: "Office Rent (194I)", invoiceTotal: "94400", gstPercent: "18", tdsPercent: "10" },
  ]);

  // Invoice age
  const [invoiceAgeDays, setInvoiceAgeDays] = useState("28");
  const [maxAgeDays, setMaxAgeDays] = useState("45");
  const [plannedDays, setPlannedDays] = useState("5");

  // Currency estimator
  const [fxAmount, setFxAmount] = useState("10000");
  const [fxRate, setFxRate] = useState("22.9");
  const [fxPair, setFxPair] = useState("AED -> INR");

  // Category allocation
  const [totalBudget, setTotalBudget] = useState("500000");
  const [catSupplies, setCatSupplies] = useState("15");
  const [catSoftware, setCatSoftware] = useState("25");
  const [catTravel, setCatTravel] = useState("20");
  const [catMarketing, setCatMarketing] = useState("25");
  const [catEvents, setCatEvents] = useState("15");

  const handleSectionChange = (code: string) => {
    setSectionCode(code);
    const found = TDS_SECTIONS.find((s) => s.code === code);
    if (found) setTdsRate(String(found.defaultRate));
  };

  // Compute results cleanly per calculatorId
  const tdsResult = useMemo(
    () =>
      calculateTdsPayable({
        grossAmount: Number(grossAmount),
        gstRatePercent: Number(gstRate),
        tdsRatePercent: Number(tdsRate),
      }),
    [grossAmount, gstRate, tdsRate]
  );

  const gstResult = useMemo(
    () =>
      calculateGstBreakdown({
        amount: Number(grossAmount),
        gstRatePercent: Number(gstRate),
        mode: gstMode,
        supplyType,
      }),
    [grossAmount, gstRate, gstMode, supplyType]
  );

  const uaeResult = useMemo(
    () =>
      calculateUaeVat({
        amount: Number(uaeAmount),
        vatRatePercent: Number(uaeVatRate),
        mode: uaeMode,
      }),
    [uaeAmount, uaeVatRate, uaeMode]
  );

  const grossUpResult = useMemo(
    () =>
      calculateGrossUpTds({
        desiredNetBase: Number(grossAmount),
        tdsRatePercent: Number(tdsRate),
        gstRatePercent: Number(gstRate),
      }),
    [grossAmount, tdsRate, gstRate]
  );

  const pettyCashResult = useMemo(
    () =>
      calculatePettyCashPool({
        monthlyLimit: Number(monthlyLimit),
        spentSoFar: Number(spentSoFar),
        pendingInQueue: Number(pendingQueue),
        daysElapsed: Number(daysElapsed),
      }),
    [monthlyLimit, spentSoFar, pendingQueue, daysElapsed]
  );

  const vendorPoolResult = useMemo(
    () =>
      calculateVendorPoolRunway({
        poolLimit: Number(poolLimit),
        paidThisCycle: Number(paidCycle),
        approvedUnpaidQueue: Number(approvedUnpaid),
        pendingApprovalAmount: Number(pendingApproval),
      }),
    [poolLimit, paidCycle, approvedUnpaid, pendingApproval]
  );

  const batchResult = useMemo(
    () =>
      calculateBatchPayables(
        batchRows.map((r) => ({
          invoiceTotal: Number(r.invoiceTotal),
          gstPercent: Number(r.gstPercent),
          tdsPercent: Number(r.tdsPercent),
        }))
      ),
    [batchRows]
  );

  const ageResult = useMemo(
    () =>
      calculateInvoiceAgeStatus({
        invoiceAgeDays: Number(invoiceAgeDays),
        maxAllowedAgeDays: Number(maxAgeDays),
        plannedPaymentDaysFromNow: Number(plannedDays),
      }),
    [invoiceAgeDays, maxAgeDays, plannedDays]
  );

  const fxResult = useMemo(
    () =>
      calculateCurrencyEquivalent({
        amount: Number(fxAmount),
        rateToTarget: Number(fxRate),
      }),
    [fxAmount, fxRate]
  );

  const isTdsCalc = [
    "tds-net-payable",
    "section-194c",
    "section-194j",
    "section-194i",
    "section-194h",
    "section-194q",
    "section-195",
  ].includes(calculatorId);

  return (
    <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)] overflow-hidden">
      <div className="tbl-bar justify-between">
        <div className="flex items-center gap-2 font-bold text-[var(--ink)]">
          <Calculator className="h-4 w-4 text-[var(--brand)]" />
          <span>Interactive Finzola Calculator</span>
        </div>
        <span className="chip-sm">Live Accurate Formulas</span>
      </div>

      <div className="p-6 md:p-8 grid gap-8 lg:grid-cols-2 items-start">
        {/* Left Inputs */}
        <div className="space-y-4">
          {isTdsCalc && (
            <>
              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                  TDS Section (Finzola Verified Enum)
                </span>
                <select
                  value={sectionCode}
                  onChange={(e) => handleSectionChange(e.target.value)}
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold text-[var(--ink)] focus:outline-none focus:border-[var(--brand)]"
                >
                  {TDS_SECTIONS.map((sec) => (
                    <option key={sec.code} value={sec.code}>
                      {sec.label} ({sec.defaultRate}%)
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid sm:grid-cols-2 gap-4">
                <NumberInput
                  id="gross-amount"
                  label="Gross Invoice Total (INR)"
                  value={grossAmount}
                  onChange={setGrossAmount}
                  suffix="₹"
                />
                <NumberInput
                  id="gst-rate"
                  label="Included GST Rate"
                  value={gstRate}
                  onChange={setGstRate}
                  suffix="%"
                />
              </div>

              <NumberInput
                id="tds-rate"
                label="TDS Rate Applied To Base"
                value={tdsRate}
                onChange={setTdsRate}
                suffix="%"
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSectionCode("194C");
                    setGrossAmount("118000");
                    setGstRate("18");
                    setTdsRate("2");
                  }}
                  className="chip-sm cursor-pointer hover:border-[var(--brand)]"
                >
                  Load PDF Example (194C · ₹1,18,000)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSectionCode("194J");
                    setGrossAmount("59000");
                    setGstRate("18");
                    setTdsRate("10");
                  }}
                  className="chip-sm cursor-pointer hover:border-[var(--brand)]"
                >
                  194J Example (₹59,000)
                </button>
              </div>
            </>
          )}

          {calculatorId === "indian-gst" && (
            <>
              <NumberInput
                id="gst-amt"
                label={gstMode === "exclusive" ? "Taxable Base Amount (INR)" : "Total Invoice Amount (INR)"}
                value={grossAmount}
                onChange={setGrossAmount}
                suffix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                    GST Slab
                  </span>
                  <select
                    value={gstRate}
                    onChange={(e) => setGstRate(e.target.value)}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold"
                  >
                    {["0", "5", "12", "18", "28"].map((r) => (
                      <option key={r} value={r}>
                        {r}% GST
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                    Calculation Mode
                  </span>
                  <select
                    value={gstMode}
                    onChange={(e) => setGstMode(e.target.value as "exclusive" | "inclusive")}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold"
                  >
                    <option value="exclusive">Add GST (Exclusive)</option>
                    <option value="inclusive">Extract GST (Inclusive)</option>
                  </select>
                </label>
              </div>
              <div className="flex gap-2">
                {(["intrastate", "interstate"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSupplyType(t)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      supplyType === t
                        ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                        : "border-[var(--line)] text-[var(--ink-mute)]"
                    }`}
                  >
                    {t === "intrastate" ? "Intra-State (CGST + SGST)" : "Inter-State (IGST)"}
                  </button>
                ))}
              </div>
            </>
          )}

          {calculatorId === "uae-vat" && (
            <>
              <NumberInput
                id="uae-amt"
                label={uaeMode === "exclusive" ? "Net Amount (AED)" : "Gross VAT-Inclusive Total (AED)"}
                value={uaeAmount}
                onChange={setUaeAmount}
                suffix="AED"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <NumberInput
                  id="uae-rate"
                  label="UAE VAT Rate"
                  value={uaeVatRate}
                  onChange={setUaeVatRate}
                  suffix="%"
                />
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                    Mode
                  </span>
                  <select
                    value={uaeMode}
                    onChange={(e) => setUaeMode(e.target.value as "exclusive" | "inclusive")}
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold"
                  >
                    <option value="exclusive">Add 5% VAT</option>
                    <option value="inclusive">Extract VAT from Total</option>
                  </select>
                </label>
              </div>
            </>
          )}

          {calculatorId === "gross-up-tds" && (
            <>
              <NumberInput
                id="desired-net"
                label="Desired Net Base Payable To Vendor (Excl. GST)"
                value={grossAmount}
                onChange={setGrossAmount}
                suffix="₹"
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <NumberInput
                  id="gu-tds"
                  label="TDS Rate"
                  value={tdsRate}
                  onChange={setTdsRate}
                  suffix="%"
                />
                <NumberInput
                  id="gu-gst"
                  label="GST Rate"
                  value={gstRate}
                  onChange={setGstRate}
                  suffix="%"
                />
              </div>
            </>
          )}

          {calculatorId === "petty-cash-burn" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <NumberInput id="pc-limit" label="Monthly Petty Cash Limit" value={monthlyLimit} onChange={setMonthlyLimit} suffix="₹" />
              <NumberInput id="pc-spent" label="Paid This Month" value={spentSoFar} onChange={setSpentSoFar} suffix="₹" />
              <NumberInput id="pc-queue" label="Approved / Pending Queue" value={pendingQueue} onChange={setPendingQueue} suffix="₹" />
              <NumberInput id="pc-days" label="Days Elapsed In Month" value={daysElapsed} onChange={setDaysElapsed} min={1} suffix="days" />
            </div>
          )}

          {calculatorId === "vendor-pool-runway" && (
            <div className="grid sm:grid-cols-2 gap-4">
              <NumberInput id="vp-limit" label="Vendor Payments Company Limit" value={poolLimit} onChange={setPoolLimit} suffix="₹" />
              <NumberInput id="vp-paid" label="Already Paid In Period" value={paidCycle} onChange={setPaidCycle} suffix="₹" />
              <NumberInput id="vp-queue" label="Approved Awaiting Payment" value={approvedUnpaid} onChange={setApprovedUnpaid} suffix="₹" />
              <NumberInput id="vp-pending" label="Pending Approval Queue" value={pendingApproval} onChange={setPendingApproval} suffix="₹" />
            </div>
          )}

          {calculatorId === "batch-invoice-payable" && (
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                Finance Payment Queue Batch (3 Sample Invoices)
              </p>
              {batchRows.map((row, idx) => (
                <div key={row.label} className="rounded-xl border border-[var(--line)] p-3 space-y-2 bg-[var(--bg)]">
                  <span className="text-xs font-bold text-[var(--ink)]">{row.label}</span>
                  <div className="grid grid-cols-3 gap-2">
                    <NumberInput
                      id={`b-amt-${idx}`}
                      label="Gross ₹"
                      value={row.invoiceTotal}
                      onChange={(v) => {
                        const next = [...batchRows];
                        next[idx] = { ...row, invoiceTotal: v };
                        setBatchRows(next);
                      }}
                    />
                    <NumberInput
                      id={`b-gst-${idx}`}
                      label="GST %"
                      value={row.gstPercent}
                      onChange={(v) => {
                        const next = [...batchRows];
                        next[idx] = { ...row, gstPercent: v };
                        setBatchRows(next);
                      }}
                    />
                    <NumberInput
                      id={`b-tds-${idx}`}
                      label="TDS %"
                      value={row.tdsPercent}
                      onChange={(v) => {
                        const next = [...batchRows];
                        next[idx] = { ...row, tdsPercent: v };
                        setBatchRows(next);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {calculatorId === "invoice-age-overdue" && (
            <div className="space-y-4">
              <NumberInput id="age-days" label="Invoice Age (Days Since Invoice Date)" value={invoiceAgeDays} onChange={setInvoiceAgeDays} suffix="days" />
              <NumberInput id="max-age" label="Company / Global Max Invoice Age Limit" value={maxAgeDays} onChange={setMaxAgeDays} min={1} suffix="days" />
              <NumberInput id="plan-days" label="Days Until Planned Payment Date (Negative = Past Due)" value={plannedDays} onChange={setPlannedDays} min={-365} suffix="days" />
            </div>
          )}

          {calculatorId === "currency-equivalent" && (
            <div className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-mute)]">
                  Conversion Direction (Enter Your Bank/Treasury Rate)
                </span>
                <select
                  value={fxPair}
                  onChange={(e) => {
                    setFxPair(e.target.value);
                    if (e.target.value === "AED -> INR") setFxRate("22.9");
                    if (e.target.value === "INR -> AED") setFxRate("0.0437");
                    if (e.target.value === "USD -> AED") setFxRate("3.6725");
                  }}
                  className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-semibold"
                >
                  <option value="AED -> INR">AED → INR</option>
                  <option value="INR -> AED">INR → AED</option>
                  <option value="USD -> AED">USD → AED</option>
                </select>
              </label>
              <NumberInput id="fx-amt" label="Source Amount" value={fxAmount} onChange={setFxAmount} />
              <NumberInput id="fx-rate" label="Applied Exchange Rate" value={fxRate} onChange={setFxRate} min={0.0001} />
            </div>
          )}

          {calculatorId === "category-spend-allocation" && (
            <div className="space-y-3">
              <NumberInput id="cat-budget" label="Total Monthly Expense Budget" value={totalBudget} onChange={setTotalBudget} suffix="₹" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <NumberInput id="c-sup" label="Supplies %" value={catSupplies} onChange={setCatSupplies} suffix="%" />
                <NumberInput id="c-soft" label="Software %" value={catSoftware} onChange={setCatSoftware} suffix="%" />
                <NumberInput id="c-trv" label="Travel %" value={catTravel} onChange={setCatTravel} suffix="%" />
                <NumberInput id="c-mkt" label="Marketing %" value={catMarketing} onChange={setCatMarketing} suffix="%" />
                <NumberInput id="c-evt" label="Events %" value={catEvents} onChange={setCatEvents} suffix="%" />
              </div>
            </div>
          )}
        </div>

        {/* Right Result Panel */}
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--ink-mute)]">
              Calculated Output
            </h3>
            <CheckCircle2 className="h-4 w-4 text-[var(--brand)]" />
          </div>

          {isTdsCalc && (
            <>
              {!tdsResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  {tdsResult.error}
                </p>
              ) : (
                <div>
                  <ResultRow label="Taxable Base (Excl. GST)" value={formatINR(tdsResult.baseAmount)} />
                  <ResultRow label={`GST (${gstRate}%)`} value={formatINR(tdsResult.gstAmount)} />
                  <ResultRow label="Gross Invoice Total" value={formatINR(tdsResult.grossAmount)} />
                  <ResultRow
                    label={`TDS (${sectionCode} @ ${tdsResult.tdsRate}%)`}
                    value={`− ${formatINR(tdsResult.tdsAmount)}`}
                    tone="danger"
                  />
                  <ResultRow
                    label="Net Payable To Vendor"
                    value={formatINR(tdsResult.netPayable)}
                    highlight
                    tone="brand"
                  />
                </div>
              )}
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--line)] p-3.5 text-xs text-[var(--ink-mute)] flex gap-2">
                <Info className="h-4 w-4 text-[var(--brand)] shrink-0 mt-0.5" />
                <span>
                  Matches Finzola approval &amp; TDS calculation: TDS applies on taxable base value
                  (excluding GST) and is tracked separately to challan deposit.
                </span>
              </div>
            </>
          )}

          {calculatorId === "indian-gst" && (
            <div>
              {!gstResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{gstResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Taxable Value" value={formatINR(gstResult.baseAmount)} />
                  {supplyType === "intrastate" ? (
                    <>
                      <ResultRow label={`CGST (${Number(gstRate) / 2}%)`} value={formatINR(gstResult.cgst)} />
                      <ResultRow label={`SGST (${Number(gstRate) / 2}%)`} value={formatINR(gstResult.sgst)} />
                    </>
                  ) : (
                    <ResultRow label={`IGST (${gstRate}%)`} value={formatINR(gstResult.igst)} />
                  )}
                  <ResultRow label="Total GST" value={formatINR(gstResult.gstAmount)} />
                  <ResultRow label="Invoice Grand Total" value={formatINR(gstResult.totalAmount)} highlight tone="brand" />
                </>
              )}
            </div>
          )}

          {calculatorId === "uae-vat" && (
            <div>
              {!uaeResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{uaeResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Net Taxable Value" value={formatAED(uaeResult.netAmount)} />
                  <ResultRow label={`UAE VAT (${uaeVatRate}%)`} value={formatAED(uaeResult.vatAmount)} />
                  <ResultRow label="Gross Invoice Total" value={formatAED(uaeResult.grossAmount)} highlight tone="brand" />
                </>
              )}
            </div>
          )}

          {calculatorId === "gross-up-tds" && (
            <div>
              {!grossUpResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{grossUpResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Grossed-Up Base Value" value={formatINR(grossUpResult.grossBase)} />
                  <ResultRow label={`GST (${gstRate}%)`} value={formatINR(grossUpResult.gstAmount)} />
                  <ResultRow label="Invoice Total To Record" value={formatINR(grossUpResult.totalInvoice)} />
                  <ResultRow label={`TDS Liability (${tdsRate}%)`} value={formatINR(grossUpResult.tdsToDeposit)} tone="danger" />
                  <ResultRow label="Net Paid To Vendor" value={formatINR(grossUpResult.netVendorReceives)} highlight tone="brand" />
                </>
              )}
            </div>
          )}

          {calculatorId === "petty-cash-burn" && (
            <div>
              {!pettyCashResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{pettyCashResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Current Pool Balance" value={formatINR(pettyCashResult.availableBalance)} />
                  <ResultRow
                    label="Balance After Pending Queue"
                    value={formatINR(pettyCashResult.afterQueueBalance)}
                    tone={pettyCashResult.blockedByPool ? "danger" : "success"}
                  />
                  <ResultRow label="Daily Spend Rate" value={formatINR(pettyCashResult.dailyBurnRate)} />
                  <ResultRow label="30-Day Projected Spend" value={formatINR(pettyCashResult.projectedMonthSpend)} />
                  <ResultRow
                    label="Recommended Top-Up Request"
                    value={formatINR(pettyCashResult.recommendedTopUp)}
                    highlight
                    tone={pettyCashResult.recommendedTopUp > 0 ? "brand" : "success"}
                  />
                </>
              )}
            </div>
          )}

          {calculatorId === "vendor-pool-runway" && (
            <div>
              {!vendorPoolResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{vendorPoolResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Remaining Pool Balance" value={formatINR(vendorPoolResult.remainingPool)} />
                  <ResultRow
                    label="Balance After Approved Queue"
                    value={formatINR(vendorPoolResult.postQueueBalance)}
                    tone={vendorPoolResult.willBlockQueue ? "danger" : "success"}
                  />
                  <ResultRow label="Balance After Pending Approvals" value={formatINR(vendorPoolResult.postApprovalBalance)} />
                  <ResultRow
                    label="Additional Pool Limit Needed"
                    value={formatINR(vendorPoolResult.additionalAllocationNeeded)}
                    highlight
                    tone={vendorPoolResult.additionalAllocationNeeded > 0 ? "danger" : "brand"}
                  />
                </>
              )}
            </div>
          )}

          {calculatorId === "batch-invoice-payable" && (
            <div>
              <ResultRow label="Total Taxable Base" value={formatINR(batchResult.totalBase)} />
              <ResultRow label="Total GST Across Invoices" value={formatINR(batchResult.totalGst)} />
              <ResultRow label="Total Gross Invoiced" value={formatINR(batchResult.totalGross)} />
              <ResultRow label="Total TDS Held For Challan" value={`− ${formatINR(batchResult.totalTds)}`} tone="danger" />
              <ResultRow label="Total Net Vendor Payout" value={formatINR(batchResult.totalNet)} highlight tone="brand" />
            </div>
          )}

          {calculatorId === "invoice-age-overdue" && (
            <div>
              {!ageResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{ageResult.error}</p>
              ) : (
                <>
                  <ResultRow
                    label="Submission Policy Check"
                    value={ageResult.blockedByAgePolicy ? "Blocked (Exceeds Age Limit)" : "Allowed"}
                    tone={ageResult.blockedByAgePolicy ? "danger" : "success"}
                  />
                  <ResultRow label="Days Remaining Before Cutoff" value={`${ageResult.daysRemainingBeforeBlock} days`} />
                  <ResultRow label="Payment Calendar Flag" value={ageResult.calendarStatus} highlight tone="brand" />
                </>
              )}
            </div>
          )}

          {calculatorId === "currency-equivalent" && (
            <div>
              {!fxResult.valid ? (
                <p className="text-sm text-rose-700 dark:text-rose-400">{fxResult.error}</p>
              ) : (
                <>
                  <ResultRow label="Conversion Pair" value={fxPair} />
                  <ResultRow label="Converted Equivalent" value={fxResult.converted.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} highlight tone="brand" />
                </>
              )}
              <p className="text-xs text-[var(--ink-mute)] pt-2">
                Note: Uses your manually supplied rate for internal budgeting across India (INR) and UAE (AED) companies.
              </p>
            </div>
          )}

          {calculatorId === "category-spend-allocation" && (
            <div>
              {(() => {
                const totalPct =
                  Number(catSupplies) +
                  Number(catSoftware) +
                  Number(catTravel) +
                  Number(catMarketing) +
                  Number(catEvents);
                const budget = Math.max(0, Number(totalBudget) || 0);
                return (
                  <>
                    <ResultRow label="Supplies" value={formatINR(round2((budget * Number(catSupplies || 0)) / 100))} />
                    <ResultRow label="Software" value={formatINR(round2((budget * Number(catSoftware || 0)) / 100))} />
                    <ResultRow label="Travel" value={formatINR(round2((budget * Number(catTravel || 0)) / 100))} />
                    <ResultRow label="Marketing" value={formatINR(round2((budget * Number(catMarketing || 0)) / 100))} />
                    <ResultRow label="Events" value={formatINR(round2((budget * Number(catEvents || 0)) / 100))} />
                    <ResultRow
                      label="Total Allocation %"
                      value={`${round2(totalPct)}%`}
                      highlight
                      tone={Math.abs(totalPct - 100) < 0.01 ? "success" : "danger"}
                    />
                  </>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

