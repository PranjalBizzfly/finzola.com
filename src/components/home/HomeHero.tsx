"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert, ShieldCheck } from "lucide-react";

// Illustrative sample data only.
const FEED = [
  { ok: true, title: "Northline Logistics", note: "paid ₹ 1,16,000 after TDS 194C" },
  { ok: true, title: "Gulf Print House", note: "approved AED 4,725 incl. VAT" },
  { ok: false, title: "Advisory Studio", note: "blocked: duplicate invoice" },
  { ok: true, title: "Metro Office Rent", note: "read in 4s, TDS 194I applied" },
];
const BARS = [42, 58, 47, 66, 54, 72, 61, 80, 69, 86, 74, 92];

export function HomeHero() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, []);
  const feed = [0, 1, 2].map((i) => FEED[(tick + i) % FEED.length]);

  return (
    <section className="home-hero">
      <div className="container-x relative py-14 lg:py-16 lg:min-h-[calc(100svh-var(--nav-h))] grid gap-14 lg:gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center">
        <div className="hero-copy text-center lg:text-left">
          <p className="kicker justify-center lg:justify-start">
            <span className="live-dot" aria-hidden="true" />
            Expense Management For Multi-Company Groups
          </p>
          <h1 className="display-1 hero-h1">
            Take Control Of <span className="hero-underline">Every Expense.</span>
          </h1>
          <p className="hero-sub text-lg md:text-[1.2rem] leading-[1.65] text-[var(--ink-mute)] max-w-[34rem] mx-auto lg:mx-0">
            Capture invoices, route approvals, pay vendors and report on spend across every company
            you run, with India GST and TDS and UAE VAT built in.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link href="/register-organization" className="btn-primary">
              Register Organization
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about-us/how-it-works" className="btn-outline">
              Explore Finzola
            </Link>
          </div>
          <ul className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm font-semibold text-[var(--ink-soft)]">
            {["AI invoice reading", "India GST & TDS, UAE VAT", "Role-based approvals"].map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--brand)]" aria-hidden="true" /> {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard mockup */}
        <div className="dash-wrap" aria-label="Finzola dashboard preview with sample data">
          <div className="dash">
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--line)]" />
              </div>
              <span className="text-[11px] font-medium text-[var(--ink-mute)]">Finzola India · November</span>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["Spend This Month", "₹ 18.4L"],
                  ["Awaiting Approval", "12"],
                  ["TDS To Deposit", "₹ 18,600"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-[var(--line)] p-3">
                    <p className="text-[10px] md:text-[11px] font-medium text-[var(--ink-mute)]">{k}</p>
                    <p className="mt-1 text-base md:text-xl font-bold tracking-tight tabular-nums">{v}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--line)] p-4">
                <div className="flex items-baseline justify-between">
                  <p className="text-xs font-semibold">Monthly Spend</p>
                  <p className="text-[11px] text-[var(--ink-mute)]">Last 12 months</p>
                </div>
                <div className="dash-bars mt-4" aria-hidden="true">
                  {BARS.map((h, i) => (
                    <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }} className={i === BARS.length - 1 ? "is-now" : ""} />
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--line)] p-4 space-y-3">
                  <p className="text-xs font-semibold">Fund Pools</p>
                  {[
                    ["Petty Cash", "62%"],
                    ["Vendor Payments", "70%"],
                  ].map(([n, w]) => (
                    <div key={n} className="space-y-1">
                      <div className="flex justify-between text-[11px]"><span className="text-[var(--ink-mute)]">{n}</span><span className="tabular-nums font-semibold">{w}</span></div>
                      <div className="h-1.5 rounded-full bg-[var(--bg-alt)] overflow-hidden"><div className="dash-fill h-full rounded-full bg-[var(--brand)]" style={{ width: w }} /></div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-[var(--line)] p-4">
                  <p className="text-xs font-semibold">Live Activity</p>
                  <ul className="mt-2 space-y-2">
                    {feed.map((f, i) => (
                      <li key={`${tick}-${i}`} className="dash-feed flex items-start gap-2 text-[11px]" style={{ animationDelay: `${i * 80}ms` }}>
                        {f.ok ? <Check className="h-3.5 w-3.5 shrink-0 text-[var(--brand)] mt-px" /> : <CircleAlert className="h-3.5 w-3.5 shrink-0 text-rose-500 mt-px" />}
                        <span className="min-w-0"><span className="font-semibold">{f.title}</span> <span className="text-[var(--ink-mute)]">{f.note}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="dash-float dash-float-a" aria-hidden="true">
            <p className="text-[11px] text-[var(--ink-mute)]">Invoice read in</p>
            <p className="text-2xl font-bold tracking-tight tabular-nums">4 sec</p>
            <p className="mt-1 text-[11px] font-semibold text-[var(--brand)]">Total matches words</p>
          </div>
          <div className="dash-float dash-float-b" aria-hidden="true">
            <p className="flex items-center gap-1.5 text-xs font-semibold"><ShieldCheck className="h-4 w-4 text-[var(--accent)]" /> Self-approval blocked</p>
            <p className="mt-0.5 text-[11px] text-[var(--ink-mute)]">Checked by the database</p>
          </div>
          <p className="mt-4 text-center text-[11px] text-[var(--ink-mute)]">Illustration with sample data.</p>
        </div>
      </div>
    </section>
  );
}
