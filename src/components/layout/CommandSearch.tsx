"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import searchIndex from "@/data/searchIndex.json";

interface SearchItem {
  slug: string;
  title: string;
  categoryLabel: string;
  eyebrow: string;
}

const ITEMS = searchIndex as SearchItem[];
const ITEM_BY_SLUG = new Map(ITEMS.map((i) => [i.slug, i]));

const START_HERE_SLUGS = [
  "/platform/role-shaped-dashboard",
  "/capture/ai-invoice-reading",
  "/approvals/single-screen-approval",
  "/platform/finance-and-payment-queue",
  "/integrations/data-platform-api",
  "/contact",
];

const START_HERE_ITEMS = START_HERE_SLUGS.map((s) => ITEM_BY_SLUG.get(s)).filter(
  (x): x is SearchItem => Boolean(x)
);

export function CommandSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const closeModal = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    const onOpen = () => {
      setActiveIndex(0);
      setOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.key === "/" && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        setActiveIndex(0);
        setOpen(true);
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };

    window.addEventListener("finzola:open-search", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("finzola:open-search", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const trimmed = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!trimmed) return START_HERE_ITEMS;
    return ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.slug.toLowerCase().includes(trimmed) ||
        item.categoryLabel.toLowerCase().includes(trimmed) ||
        item.eyebrow.toLowerCase().includes(trimmed)
    ).slice(0, 24);
  }, [trimmed]);

  const clampedIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length > 0) setActiveIndex((clampedIndex + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length > 0) setActiveIndex((clampedIndex - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && results[clampedIndex]) {
      e.preventDefault();
      const target = results[clampedIndex].slug;
      closeModal();
      router.push(target);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#071324]/75 backdrop-blur-md flex items-start justify-center p-4 pt-[8vh]"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label="Search Finzola pages"
    >
      <div
        className="w-full max-w-[640px] rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lg)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Highlighted Input Bar */}
        <div className="p-2.5 border-b border-[var(--line)]">
          <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-[var(--brand)] bg-[var(--bg)]/60">
            <Search className="h-4 w-4 text-[var(--ink-mute)] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="Search features, solutions, guides..."
              className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-mute)] focus:outline-none"
            />
            <button
              type="button"
              onClick={closeModal}
              className="px-2 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] text-[11px] font-bold text-[var(--ink-soft)] hover:text-[var(--ink)] cursor-pointer shrink-0"
              aria-label="Close search"
            >
              Esc
            </button>
          </div>
        </div>

        {/* Results / Start Here List */}
        <div className="max-h-[58vh] overflow-y-auto px-3 py-3 space-y-1">
          {!trimmed && (
            <p className="px-3 pb-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--brand)]">
              Start Here
            </p>
          )}

          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-[var(--ink-mute)]">
              No matching pages found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === clampedIndex;
              return (
                <Link
                  key={item.slug}
                  href={item.slug}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={closeModal}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors ${
                    isSelected
                      ? "bg-[var(--brand-soft)] text-[var(--brand)]"
                      : "text-[var(--ink)] hover:bg-[var(--brand-soft)]/60"
                  }`}
                >
                  <span className="text-sm font-semibold truncate">{item.title}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    {trimmed && (
                      <span className="text-[11px] font-medium text-[var(--ink-mute)] hidden sm:inline">
                        {item.categoryLabel}
                      </span>
                    )}
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${
                        isSelected ? "text-[var(--brand)]" : "text-[var(--ink-mute)]"
                      }`}
                    />
                  </span>
                </Link>
              );
            })
          )}

          <p className="px-3 pt-2 text-xs text-[var(--ink-mute)]">
            Type to search every page on the site. Use ↑ ↓ to move, Enter to open.
          </p>
        </div>

        {/* Sticky Footer Bar */}
        <Link
          href="/site-map"
          onClick={closeModal}
          className="px-4 py-3 border-t border-[var(--line)] bg-[var(--bg-alt)]/70 flex items-center justify-between text-sm hover:bg-[var(--brand-soft)]/40 transition-colors group"
        >
          <span className="inline-flex items-center gap-2.5 font-bold text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors">
            <LayoutGrid className="h-4 w-4 text-[var(--brand)]" />
            <span>Explore All Pages</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand)]">
            <span>{ITEMS.length} Pages</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
