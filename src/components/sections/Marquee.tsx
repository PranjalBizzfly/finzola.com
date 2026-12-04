import React from "react";

// An endless strip of short facts. The list is drawn twice so the loop has no seam.
export function Marquee({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6">
          <span>{item}</span>
          <span className="marquee-mark" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee ${tone === "dark" ? "marquee-dark" : ""}`}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
