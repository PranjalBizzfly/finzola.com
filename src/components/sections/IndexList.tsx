import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface IndexItem {
  href: string;
  title: string;
  note?: string;
  tag?: string;
}

// A large editorial index: one row per link, number on the left, arrow on the right.
export function IndexList({ items }: { items: IndexItem[] }) {
  return (
    <ul className="index-list">
      {items.map((item, i) => (
        <li key={item.href}>
          <Link href={item.href} className="index-row group">
            <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1">
              <span className="index-title">{item.title}</span>
              {item.note && <span className="index-note">{item.note}</span>}
            </span>
            {item.tag && <span className="index-tag">{item.tag}</span>}
            <ArrowUpRight className="index-arrow h-5 w-5 shrink-0" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
