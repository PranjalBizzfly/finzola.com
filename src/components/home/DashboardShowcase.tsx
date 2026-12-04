"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Illustrative sample data only. Not Finzola customer results.
const MONTHS = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const COMPANIES = {
  "Finzola India": { spend: [12.4, 14.1, 13.2, 15.8, 16.4, 18.4], budget: 17, unit: "₹ L" },
  "Finzola FZ-LLC": { spend: [3.1, 2.8, 3.6, 3.3, 4.0, 3.7], budget: 4.2, unit: "AED K×10" },
} as const;
type Company = keyof typeof COMPANIES;
const CATEGORIES = [
  ["Vendors", 46],
  ["Rent", 21],
  ["Professional Fees", 14],
  ["Travel", 11],
  ["Petty Cash", 8],
] as const;
const RATES: Record<string, number> = { "194C · Contractors": 2, "194J · Professional": 10, "194I · Rent": 10, "194H · Commission": 2 };

export function DashboardShowcase() {
  const [company, setCompany] = useState<Company>("Finzola India");
  const [amount, setAmount] = useState(100000);
  const [section, setSection] = useState(Object.keys(RATES)[0]);
  const data = COMPANIES[company];
  const max = Math.max(...data.spend, data.budget) * 1.1;

  const path = useMemo(() => {
    const pts = data.spend.map((v, i) => [10 + (i * 280) / (data.spend.length - 1), 130 - (v / max) * 120]);
    const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    return { line, area: `${line} L290,130 L10,130 Z`, pts };
  }, [data, max]);
  const budgetY = 130 - (data.budget / max) * 120;
  const tds = Math.round((amount * RATES[section]) / 100);
  const fmt = (n: number) => "₹ " + n.toLocaleString("en-IN");

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Spend vs budget */}
      <div className="sc-card lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--ink-mute)]">Spend Against Budget</p>
            <p className="text-3xl font-bold tracking-tight tabular-nums">
              {data.spend[data.spend.length - 1]} <span className="text-base font-medium text-[var(--ink-mute)]">{data.unit}</span>
            </p>
          </div>
          <div role="tablist" aria-label="Company" className="flex rounded-full border border-[var(--line)] p-1 text-xs font-semibold">
            {(Object.keys(COMPANIES) as Company[]).map((c) => (
              <button key={c} role="tab" aria-selected={c === company} onClick={() => setCompany(c)} className={`rounded-full px-3 py-1.5 transition-colors ${c === company ? "bg-[var(--ink)] text-[var(--bg)]" : "text-[var(--ink-mute)] hover:text-[var(--ink)]"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <svg key={company} viewBox="0 0 300 150" className="mt-6 w-full h-56" role="img" aria-label={`Monthly spend for ${company}, sample data`}>
          <defs>
            <linearGradient id="sc-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 70, 110].map((y) => <line key={y} x1="10" x2="290" y1={y} y2={y} stroke="var(--line)" strokeWidth="0.6" />)}
          <line x1="10" x2="290" y1={budgetY} y2={budgetY} stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 4" />
          <text x="290" y={budgetY - 4} textAnchor="end" fontSize="7" fill="var(--ink-mute)">Budget</text>
          <path d={path.area} fill="url(#sc-area)" className="sc-area" />
          <path d={path.line} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sc-line" pathLength={1} />
          {path.pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="2.6" fill="var(--surface)" stroke="var(--brand)" strokeWidth="1.5" />)}
          {MONTHS.map((m, i) => <text key={m} x={10 + (i * 280) / 5} y="146" textAnchor="middle" fontSize="7" fill="var(--ink-mute)">{m}</text>)}
        </svg>
      </div>

      {/* By category */}
      <div className="sc-card lg:col-span-5">
        <p className="text-sm text-[var(--ink-mute)]">Spend By Category</p>
        <p className="text-3xl font-bold tracking-tight">November</p>
        <ul className="mt-6 space-y-4">
          {CATEGORIES.map(([name, pct], i) => (
            <li key={name} className="space-y-1.5">
              <div className="flex justify-between text-sm"><span className="font-medium">{name}</span><span className="tabular-nums text-[var(--ink-mute)]">{pct}%</span></div>
              <div className="h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                <div className="sc-bar h-full rounded-full bg-[var(--brand)]" style={{ width: `${pct * 2}%`, opacity: 1 - i * 0.14, animationDelay: `${i * 90}ms` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* TDS preview */}
      <div className="sc-card lg:col-span-5">
        <p className="text-sm text-[var(--ink-mute)]">TDS Calculator Preview</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold space-y-1.5">
            <span className="block text-[var(--ink-mute)]">Invoice Amount (₹)</span>
            <input type="number" min={0} step={1000} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))} className="sc-input" />
          </label>
          <label className="text-xs font-semibold space-y-1.5">
            <span className="block text-[var(--ink-mute)]">TDS Section</span>
            <select value={section} onChange={(e) => setSection(e.target.value)} className="sc-input">
              {Object.keys(RATES).map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-[var(--line)] pt-4 text-sm">
          <div><dt className="text-[var(--ink-mute)] text-xs">Rate</dt><dd className="font-bold tabular-nums">{RATES[section]}%</dd></div>
          <div><dt className="text-[var(--ink-mute)] text-xs">TDS</dt><dd className="font-bold tabular-nums">{fmt(tds)}</dd></div>
          <div><dt className="text-[var(--ink-mute)] text-xs">Net Payable</dt><dd className="font-bold tabular-nums text-[var(--brand)]">{fmt(amount - tds)}</dd></div>
        </dl>
        <p className="mt-3 text-[11px] text-[var(--ink-mute)]">Basic rates for a quick preview. The full calculator covers thresholds and exceptions.</p>
        <Link href="/calculators" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--brand)]">
          Open Full Calculators <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Region tax cards */}
      <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
        {[
          { region: "India", lines: [["GST", "Tracked per GSTIN"], ["TDS", "15 sections to challan"], ["Payments", "UPI and bank"]], code: "IN" },
          { region: "UAE", lines: [["VAT", "5% read from invoice"], ["TRN", "Checked per vendor"], ["Payments", "IBAN and SWIFT"]], code: "AE" },
        ].map((r) => (
          <div key={r.region} className="sc-card">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[var(--ink-mute)]">Built-In Tax Rules</p>
              <span className="rounded-md border border-[var(--line)] px-2 py-0.5 font-mono text-xs">{r.code}</span>
            </div>
            <p className="text-3xl font-bold tracking-tight">{r.region}</p>
            <dl className="mt-5 divide-y divide-[var(--line)] text-sm">
              {r.lines.map(([k, v]) => (
                <div key={k} className="flex justify-between py-2.5"><dt className="font-semibold">{k}</dt><dd className="text-[var(--ink-mute)]">{v}</dd></div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="lg:col-span-12 text-xs text-[var(--ink-mute)]">Charts show sample data for illustration.</p>
    </div>
  );
}
