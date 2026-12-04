"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";

interface DirectoryGroup {
  id: string;
  name: string;
  hubSlug: string;
  pages: {
    pageNumber: number;
    slug: string;
    title: string;
  }[];
}

export function DirectoryClient({ groups }: { groups: DirectoryGroup[] }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>("all");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const totalAll = useMemo(
    () => groups.reduce((sum, g) => sum + g.pages.length, 0),
    [groups]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => selectedId === "all" || g.id === selectedId)
      .map((g) => ({
        ...g,
        pages: q
          ? g.pages.filter(
              (p) =>
                p.title.toLowerCase().includes(q) ||
                p.slug.toLowerCase().includes(q) ||
                g.name.toLowerCase().includes(q)
            )
          : g.pages,
      }))
      .filter((g) => g.pages.length > 0);
  }, [groups, selectedId, query]);

  const totalShown = useMemo(
    () => filtered.reduce((sum, g) => sum + g.pages.length, 0),
    [filtered]
  );

  const allCollapsed =
    filtered.length > 0 && filtered.every((g) => Boolean(collapsed[g.id]));

  const toggleAll = () => {
    if (allCollapsed) {
      setCollapsed({});
    } else {
      const next: Record<string, boolean> = {};
      for (const g of filtered) next[g.id] = true;
      setCollapsed(next);
    }
  };

  const toggleSection = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-12">
      {/* Filter Panel & Category Pills */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/90 p-5 sm:p-6 space-y-5 shadow-[var(--shadow)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-2xl">
            <Search className="h-4 w-4 text-[var(--ink-mute)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pages..."
              aria-label="Search pages"
              className="w-full rounded-full border border-[var(--line)] bg-[var(--bg)] pl-11 pr-9 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-mute)] focus:outline-none focus:border-[var(--brand)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-mute)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0 text-xs font-extrabold tracking-wider">
            <span className="text-[var(--ink-soft)] uppercase">{totalShown} Pages</span>
            <button
              type="button"
              onClick={toggleAll}
              className="text-[var(--brand)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              {allCollapsed ? "Expand All" : "Collapse All"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              selectedId === "all"
                ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                : "border-[var(--line)] bg-[var(--bg-alt)] text-[var(--ink-soft)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            }`}
          >
            <span>All</span>
            <span className="opacity-75 text-[11px]">{totalAll}</span>
          </button>

          {groups.map((g) => {
            const active = selectedId === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedId(active ? "all" : g.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--brand)]"
                    : "border-[var(--line)] bg-[var(--bg-alt)] text-[var(--ink-soft)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                <span>{g.name}</span>
                <span className="opacity-70 text-[11px]">{g.pages.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Editorial Category Lists */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center space-y-3">
          <p className="text-base font-bold text-[var(--ink)]">
            No matching pages found for &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedId("all");
            }}
            className="btn-outline text-sm cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {filtered.map((g) => {
            const isCollapsed = Boolean(collapsed[g.id]);
            return (
              <section key={g.id} id={`cat-${g.id}`} className="scroll-mt-24">
                <div className="flex items-end justify-between gap-4 border-b border-[var(--line)] pb-3">
                  <div className="space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] font-[family-name:var(--font-display)] tracking-tight">
                      {g.name}
                    </h2>
                    <span className="block h-[3px] w-10 rounded-full bg-[var(--brand)]" />
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSection(g.id)}
                    aria-expanded={!isCollapsed}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--ink-soft)] hover:text-[var(--brand)] transition-colors cursor-pointer shrink-0 pb-1"
                  >
                    <span>
                      {g.pages.length} {g.pages.length === 1 ? "Page" : "Pages"}
                    </span>
                    {isCollapsed ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronUp className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {!isCollapsed && (
                  <ul className="grid gap-x-8 gap-y-3.5 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                    {g.pages.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={p.slug}
                          className="inline-block text-sm font-semibold text-[var(--ink-soft)] hover:text-[var(--brand)] transition-colors"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
