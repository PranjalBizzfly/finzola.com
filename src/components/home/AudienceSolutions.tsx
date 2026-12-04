"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

// What each audience gets, built only from existing Finzola capabilities.
const AUDIENCES = [
  {
    key: "cfo",
    name: "CFOs",
    title: "One view of spend across every company.",
    points: ["Spend and pending items for each company you run", "Fund pool limits checked by the database at payment time", "Payment Calendar shows what is due and what is overdue"],
    href: "/insights",
    cta: "Insights",
  },
  {
    key: "finance",
    name: "Finance Teams",
    title: "A clean payment queue, every day.",
    points: ["Pay the net amount after TDS from the right pool", "Record transaction references and proof of payment", "Track TDS challan deposits by section"],
    href: "/payments",
    cta: "Payments",
  },
  {
    key: "accountants",
    name: "Accountants",
    title: "Tax worked out before the bill is paid.",
    points: ["India GST and 15 TDS sections, UAE VAT and TRN", "Excel exports with the date range and a TDS sheet", "Every expense keeps its invoice and history"],
    href: "/tax",
    cta: "Tax",
  },
  {
    key: "groups",
    name: "Multi-Company Groups",
    title: "One login. Each company kept apart.",
    points: ["Switch company and role from one workspace switcher", "Each company's data is isolated in the database", "Super Admin console for onboarding and defaults"],
    href: "/roles",
    cta: "Roles",
  },
  {
    key: "growing",
    name: "Growing Businesses",
    title: "Controls that are ready before you need them.",
    points: ["Personal spend limits with auto-approval inside them", "Self-approval blocked on the server", "Add companies and people as you grow"],
    href: "/approvals",
    cta: "Approvals",
  },
];

export function AudienceSolutions() {
  const [active, setActive] = useState(AUDIENCES[0].key);
  const a = AUDIENCES.find((x) => x.key === active)!;

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Who Finzola is for" className="flex gap-2 overflow-x-auto pb-1">
        {AUDIENCES.map((x) => (
          <button key={x.key} role="tab" aria-selected={x.key === active} onClick={() => setActive(x.key)} className={`aud-tab ${x.key === active ? "is-on" : ""}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div key={a.key} role="tabpanel" className="aud-panel grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="space-y-5">
          <p className="kicker">For {a.name}</p>
          <h3 className="display-2 !text-[clamp(1.8rem,3.4vw,2.75rem)]">{a.title}</h3>
          <Link href={a.href} className="btn-outline text-sm">
            {a.cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
          {a.points.map((p, i) => (
            <li key={p} className="aud-point flex items-start gap-4 p-5" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]"><Check className="h-4 w-4" /></span>
              <span className="text-[15px] font-medium text-[var(--ink)]">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
