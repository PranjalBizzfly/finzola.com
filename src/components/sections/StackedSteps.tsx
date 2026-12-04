import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface StackStep {
  title: string;
  detail: string;
  href?: string;
  meta?: string;
}

// Cards that pin as you scroll and pile on top of each other, one per step.
export function StackedSteps({ steps }: { steps: StackStep[] }) {
  return (
    <ol className="stack-steps">
      {steps.map((s, i) => {
        const body = (
          <>
            <span className="stack-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0 space-y-3">
              {s.meta && <p className="kicker">{s.meta}</p>}
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight text-[var(--ink)] font-[family-name:var(--font-display)]">
                {s.title}
              </h3>
              <p className="text-base md:text-lg leading-relaxed text-[var(--ink-mute)] max-w-2xl">{s.detail}</p>
            </div>
            {s.href && <ArrowUpRight className="stack-arrow h-6 w-6 shrink-0" aria-hidden="true" />}
          </>
        );
        return (
          <li key={s.title} className="stack-card" style={{ top: `calc(6rem + ${i * 1.25}rem)` }}>
            {s.href ? (
              <Link href={s.href} className="stack-inner group">
                {body}
              </Link>
            ) : (
              <div className="stack-inner">{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
