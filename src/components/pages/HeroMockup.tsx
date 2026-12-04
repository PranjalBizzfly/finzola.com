import React from "react";
import {
  BarChart3,
  Bell,
  Calculator,
  Check,
  Code2,
  CreditCard,
  FileText,
  HelpCircle,
  KeyRound,
  LayoutGrid,
  Receipt,
  ShieldCheck,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CategoryId, PageRecord } from "@/types/page";
import { toTitleCase } from "@/lib/text";
import { TiltStage3D } from "@/components/motion/TiltStage3D";
import { HeroOrbitScene } from "@/components/motion/HeroOrbitScene";

// Each hero mockup is drawn from the page's own content, so no two pages show the same screen.
type Layout = "timeline" | "board" | "checklist" | "document" | "table" | "chat" | "code" | "tiles";

const LOOK: Record<CategoryId, { icon: LucideIcon; hue: number; layouts: Layout[] }> = {
  main: { icon: LayoutGrid, hue: 212, layouts: ["tiles", "checklist", "board", "document"] },
  platform: { icon: LayoutGrid, hue: 222, layouts: ["board", "tiles", "timeline"] },
  roles: { icon: Users, hue: 256, layouts: ["checklist", "tiles", "board"] },
  capture: { icon: Receipt, hue: 190, layouts: ["document", "checklist", "timeline"] },
  approvals: { icon: Check, hue: 160, layouts: ["timeline", "document", "checklist"] },
  payments: { icon: CreditCard, hue: 232, layouts: ["board", "document", "timeline"] },
  tax: { icon: FileText, hue: 36, layouts: ["document", "board", "checklist"] },
  vendors: { icon: Store, hue: 280, layouts: ["document", "tiles", "checklist"] },
  insights: { icon: BarChart3, hue: 204, layouts: ["board", "tiles", "timeline"] },
  notifications: { icon: Bell, hue: 330, layouts: ["chat", "timeline", "checklist"] },
  integrations: { icon: KeyRound, hue: 245, layouts: ["code", "tiles", "timeline"] },
  trust: { icon: ShieldCheck, hue: 172, layouts: ["checklist", "board", "timeline"] },
  calculators: { icon: Calculator, hue: 215, layouts: ["board", "document"] },
  "use-cases": { icon: Users, hue: 268, layouts: ["timeline", "tiles", "board"] },
  guides: { icon: FileText, hue: 198, layouts: ["timeline", "checklist"] },
  glossary: { icon: FileText, hue: 44, layouts: ["chat", "tiles"] },
  faq: { icon: HelpCircle, hue: 218, layouts: ["chat"] },
};

function parts(page: PageRecord) {
  const bullets = page.sections.flatMap((s) => s.bullets ?? []);
  const items = (bullets.length ? bullets : page.sections.map((s) => s.heading)).slice(0, 4).map((b) => {
    const [head, ...rest] = b.split(": ");
    return { head: toTitleCase(head), rest: rest.join(": ") };
  });
  const steps = (page.walkthroughSteps?.length
    ? page.walkthroughSteps
    : items.map((i) => ({ step: i.head, detail: i.rest }))
  ).slice(0, 4);
  return { items, steps, facts: page.keyFacts.slice(0, 4) };
}

const card = "rounded-xl border border-[var(--line)] bg-[var(--surface)]";
const muted = "text-[var(--ink-mute)]";

function Body({ page, layout, seed, accent }: { page: PageRecord; layout: Layout; seed: number; accent: string }) {
  const { items, steps, facts } = parts(page);
  const code = page.sections.find((s) => s.code)?.code;
  const table = page.sections.find((s) => s.table)?.table;

  switch (layout) {
    case "timeline":
      return (
        <ol className="space-y-2.5">
          {steps.map((s, i) => (
            <li key={s.step} className="flex gap-3">
              <span className="h-6 w-6 shrink-0 rounded-full grid place-items-center text-[11px] font-extrabold text-white" style={{ background: "var(--acc-fill)" }}>
                {i + 1}
              </span>
              <div className={`${card} flex-1 min-w-0 px-3 py-2`}>
                <p className="text-xs font-bold">{toTitleCase(s.step)}</p>
                <p className={`text-[11px] line-clamp-2 ${muted}`}>{s.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "board":
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {facts.map((f) => (
              <div key={f.label} className={`${card} p-2.5 min-w-0`}>
                <p className={`text-[10px] font-bold uppercase tracking-wider ${muted}`}>{f.label}</p>
                <p className="text-sm font-extrabold break-words">{f.value}</p>
              </div>
            ))}
          </div>
          <div className={`${card} p-3`}>
            <div className="flex items-end gap-1.5 h-16" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t animate-bar-rise"
                  style={{
                    height: `${28 + ((seed >> (i % 16)) % 70)}%`,
                    background: accent,
                    opacity: 0.35 + (i % 5) * 0.13,
                    animationDelay: `${i * 45}ms`,
                  }}
                />
              ))}
            </div>
            <p className={`mt-2 text-[11px] line-clamp-1 ${muted}`}>{items[0]?.head}</p>
          </div>
        </div>
      );
    case "document":
      return (
        <div className={`${card} p-3.5 space-y-2.5`}>
          <div className="flex items-start justify-between gap-3 border-b border-dashed border-[var(--line)] pb-2.5">
            <p className="text-xs font-extrabold min-w-0">{toTitleCase(steps[0]?.step || page.eyebrow)}</p>
            <span className="shrink-0 rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase acc-ink" style={{ borderColor: accent }}>
              {page.categoryLabel}
            </span>
          </div>
          <dl className="space-y-1.5">
            {facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-3 text-[11px]">
                <dt className={muted}>{f.label}</dt>
                <dd className="font-bold text-right">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-1.5 border-t border-dashed border-[var(--line)] pt-2.5">
            {items.slice(0, 3).map((i) => (
              <p key={i.head} className="flex gap-2 text-[11px] font-semibold">
                <Check className="h-3.5 w-3.5 shrink-0 acc-ink" />
                <span className="line-clamp-1">{i.head}</span>
              </p>
            ))}
          </div>
        </div>
      );
    case "table":
      return (
        <div className={`${card} overflow-hidden`}>
          <table className="w-full table-fixed text-left text-[11px]">
            <thead className="bg-[var(--bg-alt)]">
              <tr>
                {table!.headers.slice(0, 3).map((h) => (
                  <th key={h} className="px-2.5 py-2 font-extrabold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table!.rows.slice(0, 5).map((row, i) => (
                <tr key={i} className="border-t border-[var(--line)]">
                  {row.slice(0, 3).map((c, j) => (
                    <td key={j} className="px-2.5 py-2 align-top break-words">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "chat":
      return (
        <div className="space-y-2.5">
          {page.faqs.slice(0, 2).map((f) => (
            <React.Fragment key={f.question}>
              <p className="ml-8 rounded-2xl rounded-br-sm px-3 py-2 text-xs font-bold text-white" style={{ background: "var(--acc-fill)" }}>
                {f.question}
              </p>
              <p className={`${card} mr-8 rounded-bl-sm px-3 py-2 text-[11px] line-clamp-3`}>{f.answer}</p>
            </React.Fragment>
          ))}
          <div className="flex flex-wrap gap-1.5">
            {items.slice(0, 3).map((i) => (
              <span key={i.head} className="chip-sm">{i.head}</span>
            ))}
          </div>
        </div>
      );
    case "code":
      return (
        <div className="space-y-2.5">
          <pre className="rounded-xl bg-[#071324] text-sky-200 p-3 text-[10.5px] leading-relaxed overflow-hidden whitespace-pre-wrap break-all font-mono max-h-44">
            {code!.snippet}
          </pre>
          {items.slice(0, 3).map((i) => (
            <p key={i.head} className={`${card} flex items-center gap-2 px-3 py-2 text-[11px] font-semibold`}>
              <Code2 className="h-3.5 w-3.5 shrink-0 acc-ink" />
              <span className="line-clamp-1">{i.head}</span>
            </p>
          ))}
        </div>
      );
    case "tiles":
      return (
        <div className="grid grid-cols-2 gap-2.5">
          {items.map((i, n) => (
            <div key={i.head} className={`${card} p-3 space-y-1.5 min-w-0`}>
              <span className="block h-1.5 w-8 rounded-full" style={{ background: accent, opacity: 1 - n * 0.18 }} />
              <p className="text-xs font-bold leading-snug line-clamp-2">{i.head}</p>
              <p className={`text-[11px] line-clamp-2 ${muted}`}>{i.rest || facts[n]?.value}</p>
            </div>
          ))}
        </div>
      );
    default:
      return (
        <ul className="space-y-2">
          {items.map((i) => (
            <li key={i.head} className={`${card} flex gap-2.5 px-3 py-2.5`}>
              <span className="h-5 w-5 shrink-0 rounded-md grid place-items-center text-white" style={{ background: "var(--acc-fill)" }}>
                <Check className="h-3 w-3" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold">{i.head}</p>
                {i.rest && <p className={`text-[11px] line-clamp-1 ${muted}`}>{i.rest}</p>}
              </div>
            </li>
          ))}
        </ul>
      );
  }
}

export function HeroMockup({ page }: { page: PageRecord }) {
  const look = LOOK[page.category];
  const Icon = look.icon;
  const seed = [...page.slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const layout: Layout = page.sections.some((s) => s.code)
    ? "code"
    : page.sections.some((s) => s.table)
      ? "table"
      : look.layouts.filter((l) => l !== "code")[page.pageNumber % look.layouts.filter((l) => l !== "code").length];
  const hue = look.hue + (seed % 28) - 14;
  const accent = `hsl(${hue} 78% 48%)`;
  const badge = page.keyFacts[seed % Math.max(1, page.keyFacts.length)];

  return (
    <figure
      className="mk-stage min-w-0"
      aria-label={`${page.title} preview`}
      style={{
        "--acc-fill": `hsl(${hue} 78% 26%)`,
        "--acc-ink": `hsl(${hue} 78% 30%)`,
        "--acc-ink-dark": `hsl(${hue} 78% 72%)`,
        backgroundImage: `radial-gradient(80% 60% at ${20 + (seed % 60)}% 0%, hsl(${hue} 80% 55% / 0.22), transparent 70%)`,
      } as React.CSSProperties}
    >
      <HeroOrbitScene compact />
      <TiltStage3D maxTilt={6} className="relative z-10 w-[min(100%,29rem)]">
        <div className="mk-card !w-full !p-0 overflow-hidden animate-stage-enter">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] bg-[var(--bg-alt)] px-3 py-2" aria-hidden="true">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-rose-400 shrink-0" />
              <span className="h-2 w-2 rounded-full bg-amber-400 shrink-0" />
              <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
              <span className={`ml-2 min-w-0 truncate font-mono text-[10px] ${muted}`}>finzola.com{page.slug}</span>
            </div>
            <span className="h-2 w-2 rounded-full shrink-0 animate-pulse-live" style={{ background: accent }} />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="depth-3d-sm h-9 w-9 shrink-0 rounded-xl grid place-items-center text-white" style={{ background: "var(--acc-fill)" }}>
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold leading-tight">{page.title}</p>
                <p className={`text-[11px] truncate ${muted}`}>{page.eyebrow}</p>
              </div>
            </div>
            <Body page={page} layout={layout} seed={seed} accent={accent} />
            {badge && (
              <p className="flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[11px] font-bold" style={{ background: `hsl(${hue} 80% 55% / 0.12)` }}>
                <span className={muted}>{badge.label}</span>
                <span className="text-right">{badge.value}</span>
              </p>
            )}
          </div>
        </div>
      </TiltStage3D>
    </figure>
  );
}
