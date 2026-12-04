import React from "react";

// Section heading: a small numbered label, a large title and an optional lead, all left aligned.
export function SectionHead({
  index,
  label,
  title,
  lead,
  action,
  invert = false,
}: {
  index?: string;
  label: string;
  title: React.ReactNode;
  lead?: string;
  action?: React.ReactNode;
  invert?: boolean;
}) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end ${invert ? "text-white" : ""}`}>
      <div className="space-y-4 max-w-3xl">
        <p className="kicker">
          {index && <span className="kicker-index">{index}</span>}
          {label}
        </p>
        <h2 className={`display-2 ${invert ? "!text-white" : ""}`}>{title}</h2>
        {lead && <p className={`text-lg leading-relaxed max-w-2xl ${invert ? "text-slate-300" : "text-[var(--ink-mute)]"}`}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}
