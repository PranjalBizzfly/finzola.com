"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Coins, Percent, Search, Wallet } from "lucide-react";

export interface CalcItem {
  slug: string;
  title: string;
  lead: string;
}

// Groups come from the calculator's own page address.
function groupOf(slug: string) {
  if (/gst|vat|currency/.test(slug)) return "GST, VAT And Currency";
  if (/tds|194|gross-up/.test(slug)) return "TDS";
  if (/petty|pool|batch/.test(slug)) return "Cash And Fund Pools";
  return "Invoices And Spend";
}
const ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  TDS: Percent,
  "GST, VAT And Currency": Coins,
  "Cash And Fund Pools": Wallet,
  "Invoices And Spend": Calculator,
};

export function CalculatorExplorer({ items }: { items: CalcItem[] }) {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All");
  const withGroup = useMemo(() => items.map((c) => ({ ...c, group: groupOf(c.slug) })), [items]);
  const groups = ["All", ...Array.from(new Set(withGroup.map((c) => c.group)))];
  const shown = withGroup.filter(
    (c) => (group === "All" || c.group === group) && (c.title + " " + c.lead).toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Calculator groups" className="flex gap-2 overflow-x-auto pb-1">
          {groups.map((g) => {
            const n = g === "All" ? withGroup.length : withGroup.filter((c) => c.group === g).length;
            return (
              <button key={g} role="tab" aria-selected={g === group} onClick={() => setGroup(g)} className={`aud-tab ${g === group ? "is-on" : ""}`}>
                {g} <span className="ml-1 opacity-60 tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">Search calculators</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-mute)]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search calculators" className="sc-input !rounded-full !pl-10" />
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[var(--line)] p-10 text-center text-[var(--ink-mute)]">No calculator matches &ldquo;{q}&rdquo;.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((c) => {
            const Icon = ICON[c.group];
            return (
              <li key={c.slug}>
                <Link href={c.slug} className="calc-card group">
                  <div className="flex items-center justify-between">
                    <span className="feat-icon"><Icon className="h-5 w-5" /></span>
                    <span className="text-xs font-semibold text-[var(--ink-mute)]">{c.group}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[var(--ink)]">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-mute)] line-clamp-2">{c.lead}</p>
                  <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">
                    Open Calculator <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
