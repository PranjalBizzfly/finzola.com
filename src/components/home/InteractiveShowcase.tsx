"use client";

import React, { useEffect, useState } from "react";
import { Building2, CheckCircle2, FileText, ShieldCheck, Wallet, Calendar } from "lucide-react";
import { VisualMockup } from "@/components/pages/VisualMockups";
import { TiltStage3D } from "@/components/motion/TiltStage3D";
import { PageRecord } from "@/types/page";

const TABS: {
  id: string;
  title: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  visualKind: PageRecord["visualKind"];
}[] = [
  {
    id: "capture",
    title: "AI Invoice Reading & Tax Entry",
    summary:
      "Upload Indian GST or UAE VAT invoices, even scanned or rotated. Finzola extracts vendor, invoice number, date, line items, and TDS net payable automatically.",
    icon: FileText,
    visualKind: "capture",
  },
  {
    id: "approvals",
    title: "Single-Screen Approvals & Spend Limits",
    summary:
      "Approvers see gross, TDS, net payable, invoice file, and history on one screen. Expenses inside personal spend limits and fund balances auto-approve cleanly.",
    icon: ShieldCheck,
    visualKind: "approval",
  },
  {
    id: "payments",
    title: "Payment Queue, Proof & Two Fund Pools",
    summary:
      "Finance pays from separate Petty Cash (monthly limit) and Vendor Payment pools with transaction references, proof attachments, and database balance re-checks.",
    icon: Wallet,
    visualKind: "payment",
  },
  {
    id: "vendors",
    title: "One Vendor Master For India & UAE",
    summary:
      "Fetch business details via India GSTIN with PAN, TAN, IFSC, and UPI, or manage UAE TRN, IBAN, SWIFT/BIC, AED currencies, and vendor agreements in one place.",
    icon: Building2,
    visualKind: "vendor-in",
  },
  {
    id: "insights",
    title: "Payment Calendar & Scheduled Excel Reports",
    summary:
      "Track approved unpaid expenses by planned date, flag overdue or unplanned items, and deliver role-formatted Excel workbooks with TDS sheets on schedule.",
    icon: Calendar,
    visualKind: "calendar",
  },
];

export function InteractiveShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % TABS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="space-y-2.5" role="tablist" aria-label="Finzola core capabilities">
        {TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const isSelected = active === idx;
          return (
            <div
              key={tab.id}
              onClick={() => setActive(idx)}
              className={`w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                isSelected
                  ? "border-[var(--brand)]/50 bg-[var(--surface)] shadow-[var(--shadow)]"
                  : "border-transparent hover:bg-[var(--brand-soft)]/40"
              }`}
            >
              <div
                className={`h-10 w-10 rounded-xl grid place-items-center shrink-0 transition-colors ${
                  isSelected
                    ? "bg-[var(--brand)] text-[var(--on-brand)]"
                    : "bg-[var(--brand-soft)] text-[var(--brand)]"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-1 min-w-0 flex-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive(idx);
                  }}
                  className="w-full text-left font-bold text-base text-[var(--ink)] cursor-pointer focus-visible:outline-none"
                >
                  {tab.title}
                </button>
                {isSelected && (
                  <p className="text-sm text-[var(--ink-mute)] leading-relaxed">{tab.summary}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <TiltStage3D maxTilt={5}>
          <div key={TABS[active].id} className="animate-stage-enter">
            <VisualMockup kind={TABS[active].visualKind} />
          </div>
        </TiltStage3D>
        <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[var(--ink-mute)]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--brand)]" />
          <span>Hover to pause preview · Select any workflow stage to inspect</span>
        </div>
      </div>
    </div>
  );
}

