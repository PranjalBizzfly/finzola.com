import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageRecord } from "@/types/page";
import { SectionHead } from "@/components/sections/SectionHead";

// Related pages as a horizontal row of cards that snaps as you scroll.
export function RelatedPagesGrid({ pages }: { pages: PageRecord[] }) {
  if (!pages || pages.length === 0) return null;

  return (
    <section className="space-y-8 border-t border-[var(--line)] pt-12">
      <SectionHead
        label="Keep Reading"
        title="Related Pages"
        action={
          <Link href="/site-map" className="btn-outline text-sm">
            Browse All Pages →
          </Link>
        }
      />
      <ul className="rel-row">
        {pages.map((p, i) => (
          <li key={p.slug}>
            <Link href={p.slug} className="rel-card group">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--ink-mute)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xs font-semibold text-[var(--ink-mute)]">{p.categoryLabel}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold tracking-tight text-[var(--ink)]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-mute)] line-clamp-3">{p.lead}</p>
              <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">
                Read Page
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
