"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface HubItem {
  id: string;
  name: string;
  description: string;
  hubSlug: string;
  group: string;
}

// Groups on the left, the chosen group's hubs on the right.
export function HubExplorer({ hubs }: { hubs: HubItem[] }) {
  const groups = Array.from(new Set(hubs.map((h) => h.group)));
  const [active, setActive] = useState(groups[0]);
  const shown = hubs.filter((h) => h.group === active);

  return (
    <div className="hx grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div role="tablist" aria-label="Hub groups" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
        {groups.map((g, i) => {
          const count = hubs.filter((h) => h.group === g).length;
          const on = g === active;
          return (
            <button
              key={g}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(g)}
              className={`hx-tab ${on ? "is-on" : ""}`}
            >
              <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-left font-semibold whitespace-nowrap">{g}</span>
              <span className="hx-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="hx-panel">
        <div className="flex items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <p className="text-sm text-[var(--ink-mute)]">Group</p>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)]">{active}</h3>
          </div>
          <p className="font-[family-name:var(--font-display)] text-5xl font-bold leading-none text-[var(--ink)] tabular-nums">
            {shown.length}
            <span className="ml-2 text-sm font-medium text-[var(--ink-mute)]">{shown.length === 1 ? "Hub" : "Hubs"}</span>
          </p>
        </div>
        <ul key={active} className="hx-list mt-5 grid gap-3 sm:grid-cols-2">
          {shown.map((h, i) => (
            <li key={h.id} style={{ animationDelay: `${i * 60}ms` }}>
              <Link href={h.hubSlug} className="hx-card group">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-lg font-bold tracking-tight text-[var(--ink)]">{h.name}</span>
                  <ArrowUpRight className="hx-arrow h-5 w-5 shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-mute)] line-clamp-2">{h.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
