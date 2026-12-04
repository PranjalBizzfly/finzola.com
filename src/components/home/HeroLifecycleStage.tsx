"use client";

import React, { useState } from "react";
import { CheckCircle2, FileText, ShieldCheck, Wallet, BarChart3 } from "lucide-react";
import { TiltStage3D } from "@/components/motion/TiltStage3D";
import { HeroOrbitScene } from "@/components/motion/HeroOrbitScene";

const STAGES = [
  {
    id: "submit",
    label: "1. Submit",
    icon: FileText,
    badge: "Invoice Read",
    title: "AI Invoice Capture",
    vendor: "Northline Logistics Pvt Ltd",
    invoice: "NL/24-25/0418",
    date: "12 Nov 2026",
    pool: "Vendor payment",
    tax: "TDS 194C · 2%",
    note: "Cross-checked total against amount in words. Duplicate & age checks passed.",
  },
  {
    id: "approve",
    label: "2. Approve",
    icon: ShieldCheck,
    badge: "Pending Approval",
    title: "Single-Screen Decision",
    vendor: "Northline Logistics Pvt Ltd",
    invoice: "Gross ₹ 1,18,000.00",
    date: "TDS − ₹ 2,000.00",
    pool: "Net ₹ 1,16,000.00",
    tax: "Assign Finance User",
    note: "Inside personal spend limit & fund balance -> eligible for auto-approval.",
  },
  {
    id: "pay",
    label: "3. Pay",
    icon: Wallet,
    badge: "Fund Verified",
    title: "Payment Queue & Proof",
    vendor: "Vendor Payments Pool",
    invoice: "Ref #TXN-908412",
    date: "Proof Attached",
    pool: "TDS Challan Tracked",
    tax: "DB Balance Checked",
    note: "Database re-verifies fund balance at payment moment; proof emailed to vendor.",
  },
  {
    id: "report",
    label: "4. Report",
    icon: BarChart3,
    badge: "Export Ready",
    title: "Payment Calendar & Excel",
    vendor: "Multi-Company Rollup",
    invoice: "Role-Shaped Dashboard",
    date: "Scheduled Email",
    pool: "Dedicated TDS Sheet",
    tax: "Daily / Weekly / Monthly",
    note: "Overdue & unplanned items flagged; formatted spreadsheets arrive on schedule.",
  },
];

export function HeroLifecycleStage() {
  const [active, setActive] = useState(0);
  const current = STAGES[active];
  const Icon = current.icon;

  return (
    <div className="mk-stage !min-h-[26rem]">
      <HeroOrbitScene compact />
      <TiltStage3D maxTilt={6} className="w-full max-w-md relative z-10">
        <div className="space-y-4">
          {/* Stage Switcher Pills */}
          <div className="depth-3d-sm grid grid-cols-4 gap-1.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-sm">
            {STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`px-2 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  active === idx
                    ? "bg-[var(--brand)] text-[var(--on-brand)] shadow-sm"
                    : "text-[var(--ink-mute)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)]"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Active 3D Card */}
          <div key={current.id} className="mk-card !w-full space-y-3.5 animate-stage-enter overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="ic-soft !w-9 !h-9">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-[var(--ink-mute)] font-semibold">Finzola Workflow</p>
                  <p className="text-sm font-extrabold text-[var(--ink)]">{current.title}</p>
                </div>
              </div>
              <span className="chip-sm inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)] animate-pulse-live" />
                {current.badge}
              </span>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-alt)] p-3 space-y-2 text-xs">
              {current.id === "submit" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[var(--brand)]/20 to-transparent border-b border-[var(--brand)]/40 animate-scan-beam"
                />
              )}
              <div className="flex items-center justify-between">
                <span className="text-[var(--ink-mute)]">Entity / Record</span>
                <span className="font-bold text-[var(--ink)]">{current.vendor}</span>
              </div>
              <div className="flex items-center justify-between tabular-nums">
                <span className="text-[var(--ink-mute)]">Reference</span>
                <span className="font-mono font-bold text-[var(--ink)]">{current.invoice}</span>
              </div>
              <div className="flex items-center justify-between tabular-nums">
                <span className="text-[var(--ink-mute)]">Tax / Schedule</span>
                <span className="font-bold text-[var(--ink)]">{current.date}</span>
              </div>
              <div className="flex items-center justify-between tabular-nums border-t border-[var(--line)] pt-2">
                <span className="text-[var(--ink-mute)]">{current.tax}</span>
                <span className="font-extrabold text-[var(--brand)]">{current.pool}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-[var(--ink-mute)] leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-[var(--brand)] shrink-0 mt-0.5" />
              <span>{current.note}</span>
            </div>
          </div>
        </div>
      </TiltStage3D>
    </div>
  );
}

