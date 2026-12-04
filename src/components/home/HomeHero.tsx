"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, CircleAlert } from "lucide-react";

// Orbit illustration: each ring is a company, each moon an expense, each pulse an invoice arriving.
const RINGS = [
  { r: 70, dur: 18, moons: 2 },
  { r: 115, dur: 28, moons: 3 },
  { r: 160, dur: 40, moons: 4 },
];
const FEED = [
  { ok: true, title: "Northline Logistics", co: "Finzola India", note: "paid ₹ 1,16,000 after TDS 194C" },
  { ok: true, title: "Gulf Print House", co: "Finzola FZ-LLC", note: "approved AED 4,725 incl. VAT" },
  { ok: false, title: "Advisory Studio", co: "Finzola India", note: "blocked: duplicate invoice AS/0093" },
  { ok: true, title: "Metro Office Rent", co: "Finzola India", note: "read in 4s, TDS 194I applied" },
];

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
      <div className="container-x relative py-14 lg:py-16 lg:min-h-[calc(100svh-var(--nav-h))] grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
        <div className="hero-copy text-center lg:text-left">
          <p className="kicker justify-center lg:justify-start">
            <span className="live-dot" aria-hidden="true" />
            Expense Management Suite
          </p>
          <h1 className="display-1 hero-h1">
            Every Expense, <span className="hero-underline">Accounted For.</span>
          </h1>
          <p className="hero-sub text-lg md:text-[1.2rem] leading-[1.65] text-[var(--ink-mute)] max-w-[34rem] mx-auto lg:mx-0">
            Finzola captures every invoice, routes every approval and pays every vendor, with India
            GST and TDS and UAE VAT built in, for every company you run.
          </p>
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link href="/register-organization" className="btn-primary">
              Register Organization
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/about-us/how-it-works" className="btn-outline">
              See What&apos;s Inside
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

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="orbit" aria-hidden="true">
            <div className="orbit-core">F</div>
            {RINGS.map((ring, ri) => (
              <div
                key={ring.r}
                className="orbit-ring"
                style={{ width: ring.r * 2, height: ring.r * 2, animationDuration: `${ring.dur}s` }}
              >
                {Array.from({ length: ring.moons }).map((_, mi) => (
                  <span
                    key={mi}
                    className={`orbit-moon ${ri === 1 && mi === 0 ? "is-alert" : ""}`}
                    style={{ transform: `rotate(${(360 / ring.moons) * mi + ri * 25}deg) translateX(${ring.r}px)` }}
                  />
                ))}
                <span className="orbit-pulse" style={{ animationDelay: `${ri * 1.3}s` }} />
              </div>
            ))}
            <div className="orbit-chip left-0 top-4">
              <p className="text-xl font-extrabold tabular-nums">12,480</p>
              <p className="text-[11px] text-[var(--ink-mute)]">invoices processed</p>
            </div>
            <div className="orbit-chip right-0 top-20 [animation-delay:-3s]">
              <p className="text-xl font-extrabold tabular-nums">326 h</p>
              <p className="text-[11px] text-[var(--ink-mute)]">saved this quarter</p>
            </div>
          </div>

          <div className="orbit-feed" aria-label="Sample expense activity">
            {feed.map((f, i) => (
              <div key={`${tick}-${i}`} className="orbit-feed-row" style={{ animationDelay: `${i * 80}ms` }}>
                {f.ok ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <CircleAlert className="h-4 w-4 shrink-0 text-rose-500" />
                )}
                <p className="min-w-0 truncate text-xs">
                  <span className="font-bold">{f.title}</span>{" "}
                  <span className="text-[var(--ink-mute)]">· {f.co} · {f.note}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-[var(--ink-mute)]">
            <span>Ring: a company you run</span>
            <span>Moon: one expense</span>
            <span>Pulse: an invoice arriving</span>
          </div>
          <p className="mt-1 text-center text-[10px] text-[var(--ink-mute)]">Illustration with sample data.</p>
        </div>
      </div>
    </section>
  );
}
