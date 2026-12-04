import React from "react";

export interface TocItem {
  id: string;
  label: string;
}

export function OnThisPageToc({ items }: { items: TocItem[] }) {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-3"
    >
      <h2 className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-mute)]">
        On This Page
      </h2>
      <ul className="space-y-1.5 border-l border-[var(--line)]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="block pl-3.5 py-1 text-sm text-[var(--ink-mute)] hover:text-[var(--brand)] border-l-2 border-transparent hover:border-[var(--brand)] -ml-[1px] transition-colors"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

