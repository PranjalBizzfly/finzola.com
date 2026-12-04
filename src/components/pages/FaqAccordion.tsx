"use client";

import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/types/page";
import { toTitleCase } from "@/lib/text";

// A centred FAQ block. Only one question is open at a time.
export function FaqAccordion({
  items,
  title = "Frequently Asked Questions",
}: {
  items: FaqItem[];
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const id = useId();

  if (!items || items.length === 0) return null;

  return (
    <section id="faqs" className="scroll-mt-24 w-full max-w-3xl mx-auto space-y-5">
      <h2 className="text-center text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--ink)] font-[family-name:var(--font-display)]">
        {title}
      </h2>
      <div className="space-y-3" data-stagger="true">
        {items.map((item, idx) => {
          const open = openIndex === idx;
          const panelId = `${id}-panel-${idx}`;
          const buttonId = `${id}-button-${idx}`;
          return (
            <div
              key={item.question}
              className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setOpenIndex(open ? null : idx)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[var(--ink)] hover:bg-[var(--brand-soft)]/40 transition-colors cursor-pointer"
                >
                  <span className="text-base leading-snug">{toTitleCase(item.question)}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--brand)] transition-transform duration-200 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!open}
                className="px-5 pb-4 text-sm leading-relaxed text-[var(--ink-mute)] border-t border-[var(--line)]/60"
              >
                <p className={`pt-3 ${open ? "animate-stage-enter" : ""}`}>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
