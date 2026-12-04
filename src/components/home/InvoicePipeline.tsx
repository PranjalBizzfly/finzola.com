"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleCheck, FileUp, ScanText, ShieldCheck, UserCheck, Wallet } from "lucide-react";

// Sample invoice, for illustration only.
const STEPS = [
  { key: "upload", label: "Upload", icon: FileUp, text: "Drop a PDF or a phone photo. Scanned and rotated invoices are fine." },
  { key: "extract", label: "AI Extraction", icon: ScanText, text: "Vendor, invoice number, date, tax and line items are read for you." },
  { key: "validate", label: "Validation", icon: ShieldCheck, text: "The total is checked against the amount in words, and duplicates are stopped." },
  { key: "approve", label: "Approval", icon: UserCheck, text: "It goes to the approver the maker chose. Self-approval is blocked." },
  { key: "pay", label: "Payment", icon: Wallet, text: "Finance pays the net amount from the right fund pool and records proof." },
] as const;

const FIELDS = [
  ["Vendor", "Northline Logistics"],
  ["Invoice No.", "NL/24-25/0418"],
  ["Date", "12 Nov"],
  ["Taxable", "₹ 1,00,000"],
  ["GST 18%", "₹ 18,000"],
  ["TDS 194C 2%", "− ₹ 2,000"],
];

export function InvoicePipeline() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2800);
    return () => window.clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setStep(i);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
      {/* Steps */}
      <ol className="space-y-2" aria-label="Invoice processing steps">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const on = i === step;
          const done = i < step;
          return (
            <li key={s.key}>
              <button type="button" onClick={() => pick(i)} aria-current={on ? "step" : undefined} className={`ip-step ${on ? "is-on" : ""} ${done ? "is-done" : ""}`}>
                <span className="ip-icon">{done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}</span>
                <span className="min-w-0 text-left">
                  <span className="block font-semibold">{s.label}</span>
                  <span className="ip-text block text-sm text-[var(--ink-mute)]">{s.text}</span>
                </span>
                {on && auto && <span className="ip-timer" aria-hidden="true" />}
              </button>
            </li>
          );
        })}
        <li className="pt-4">
          <Link href="/capture" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--brand)]">
            See Invoice Capture <ArrowRight className="h-4 w-4" />
          </Link>
        </li>
      </ol>

      {/* Visual */}
      <div className="ip-stage" aria-hidden="true">
        <div className="ip-doc">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold">TAX INVOICE</p>
              <p className="text-[10px] text-[var(--ink-mute)]">Northline Logistics Pvt Ltd</p>
            </div>
            <span className="text-[10px] font-mono text-[var(--ink-mute)]">NL/24-25/0418</span>
          </div>
          <div className="mt-4 space-y-2">
            {[80, 64, 72, 50, 68, 40].map((w, i) => (
              <div key={i} className="h-2 rounded bg-[var(--bg-alt)]" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-4 flex justify-between border-t border-dashed border-[var(--line)] pt-2 text-[11px]">
            <span className="text-[var(--ink-mute)]">Total</span>
            <span className="font-bold">₹ 1,18,000</span>
          </div>
          {step === 1 && <span className="ip-scan" />}
          {step === 0 && <span className="ip-drop">Uploading…</span>}
        </div>

        <div className={`ip-panel ${step >= 1 ? "is-shown" : ""}`}>
          <p className="text-xs font-semibold">Extracted Fields</p>
          <dl className="mt-2 space-y-1.5">
            {FIELDS.map(([k, v], i) => (
              <div key={k} className="ip-field flex justify-between gap-4 text-[11px]" style={{ transitionDelay: step >= 1 ? `${i * 90}ms` : "0ms" }}>
                <dt className="text-[var(--ink-mute)]">{k}</dt>
                <dd className="font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
          <div className={`ip-checks ${step >= 2 ? "is-shown" : ""}`}>
            {["Total matches words", "No duplicate found", "Within spend limit"].map((c) => (
              <p key={c} className="flex items-center gap-1.5 text-[11px] font-semibold"><CircleCheck className="h-3.5 w-3.5 text-[var(--brand)]" />{c}</p>
            ))}
          </div>
        </div>

        <div className={`ip-badge ${step >= 3 ? "is-shown" : ""}`}>
          <p className="text-[11px] text-[var(--ink-mute)]">{step >= 4 ? "Paid from Vendor Payments" : "Approved by R. Mehta"}</p>
          <p className="text-lg font-bold tabular-nums">{step >= 4 ? "₹ 1,16,000" : "Ready To Pay"}</p>
        </div>
      </div>
    </div>
  );
}
