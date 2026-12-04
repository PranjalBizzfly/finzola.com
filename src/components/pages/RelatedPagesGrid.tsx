import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageRecord } from "@/types/page";

export function RelatedPagesGrid({ pages }: { pages: PageRecord[] }) {
  if (!pages || pages.length === 0) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-[var(--ink)] font-[family-name:var(--font-display)]">
          Related Pages
        </h2>
        <Link href="/site-map" className="text-sm font-bold text-[var(--brand)] hover:underline">
          Browse All Pages →
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger="true">
        {pages.map((p) => (
          <Link
            key={p.slug}
            href={p.slug}
            className="group card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <span className="chip-sm">{p.categoryLabel}</span>
              <h3 className="font-bold text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors">
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ink-mute)] line-clamp-2">
                {p.lead}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand)]">
              Read Specification
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

