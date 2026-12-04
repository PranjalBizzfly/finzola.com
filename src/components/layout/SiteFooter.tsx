import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileBarChart2,
  Mail,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { FinzolaLogo } from "./FinzolaLogo";
import { FollowUs, MadeWith, PaymentCards } from "./FooterExtras";
import { CATEGORIES } from "@/data/categories";
import { PAGES_BY_CATEGORY } from "@/data/pages";
import { pageName } from "@/data/nav";
import { FOOTER_DIRECTORY } from "@/data/footerDirectory";
import { CategoryId } from "@/types/page";

const BOTTOM_LEGAL_LINKS = [
  "/legal/data-isolation-policy",
  "/legal/pwa-and-storage-notice",
  "/site-map",
];

const FEATURE_CARDS = [
  {
    href: "/capture/ai-invoice-reading",
    subtitle: "OCR & TDS Math",
    badge: "Capture",
    icon: ScanLine,
  },
  {
    href: "/approvals/single-screen-approval",
    subtitle: "Spend Limits & Rules",
    badge: "Control",
    icon: SlidersHorizontal,
  },
  {
    href: "/platform/scheduled-reports-workspace",
    subtitle: "Automated Excel Packs",
    badge: "Reports",
    icon: FileBarChart2,
  },
  {
    href: "/trust-and-security/company-data-isolation",
    subtitle: "Isolation & Audit Trail",
    badge: "Security",
    icon: ShieldCheck,
  },
];

const WHY_FINZOLA_POINTS = [
  "Every Expense Run In One Place",
  "Gross, TDS & Net On One Screen",
  "Fund Pools Checked At Save",
  "One Login Across Companies",
];

interface FooterBlock {
  heading: string;
  links: string[];
  hubSlug?: string;
  totalCount?: number;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="space-y-2">
      <h3 className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
        {title}
      </h3>
      <div className="h-[1px] w-full bg-white/10 relative">
        <span className="block h-[2px] w-11 bg-[var(--brand)] rounded-full -top-[0.5px] relative" />
      </div>
    </div>
  );
}

function FooterColumn({ block }: { block: FooterBlock }) {
  return (
    <div className="space-y-3">
      <SectionHeader title={block.heading} />
      <ul className="space-y-2 text-[13px] text-slate-400">
        {block.links.map((href) => (
          <li key={href}>
            <Link href={href} className="hover:text-sky-400 transition-colors">
              {pageName(href)}
            </Link>
          </li>
        ))}
      </ul>
      {block.hubSlug && (
        <div className="pt-1">
          <span className="relative inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1 rounded-full border border-[var(--brand)]/40 bg-[var(--brand)]/5 text-[11px] font-bold text-sky-400 hover:bg-[var(--brand)]/15 hover:border-[var(--brand)] transition-colors">
            <Link href={block.hubSlug} className="after:absolute after:inset-0">
              {pageName(block.hubSlug)}
            </Link>
            {block.totalCount !== undefined && (
              <span className="text-slate-400">· {block.totalCount} Pages</span>
            )}
          </span>
        </div>
      )}
    </div>
  );
}

function buildFooterData() {
  const seen = new Set<string>([
    "/",
    "/register-organization",
    "/contact/api-documentation-request",
    // directory pages are listed once, below the line
    ...FOOTER_DIRECTORY.flatMap((g) => g.links),
    ...FEATURE_CARDS.map((c) => c.href),
    ...BOTTOM_LEGAL_LINKS,
  ]);

  const catMeta = new Map(CATEGORIES.map((c) => [c.id, c]));

  const takeUnique = (hrefs: string[], limit?: number) => {
    const out: string[] = [];
    for (const h of hrefs) {
      if (seen.has(h)) continue;
      seen.add(h);
      out.push(h);
      if (limit && out.length >= limit) break;
    }
    return out;
  };

  const categoryBlock = (id: CategoryId, headingOverride?: string, limit = 8): FooterBlock => {
    const meta = catMeta.get(id)!;
    const allSlugs = PAGES_BY_CATEGORY[id].map((p) => p.slug);
    const hubInSeen = seen.has(meta.hubSlug);
    if (!hubInSeen) seen.add(meta.hubSlug);
    const links = takeUnique(
      allSlugs.filter((s) => s !== meta.hubSlug),
      limit
    );
    return {
      heading: headingOverride || pageName(meta.hubSlug),
      links,
      hubSlug: hubInSeen ? undefined : meta.hubSlug,
      totalCount: allSlugs.length,
    };
  };

  // Reserve key hub links first so every upper pill keeps its clean category hub URL
  const leftInsights = categoryBlock("insights", undefined, 8);
  const leftNotifications = categoryBlock("notifications", undefined, 7);

  const centerBlocks: FooterBlock[] = [
    categoryBlock("platform", undefined, 8),
    categoryBlock("roles", undefined, 8),
    categoryBlock("capture", undefined, 8),
    categoryBlock("approvals", undefined, 8),
    categoryBlock("payments", undefined, 8),
    categoryBlock("tax", undefined, 8),
    categoryBlock("vendors", undefined, 8),
    categoryBlock("integrations", undefined, 8),
    categoryBlock("calculators", undefined, 8),
    categoryBlock("guides", undefined, 8),
    categoryBlock("glossary", undefined, 8),
  ];

  const rightUseCases = categoryBlock("use-cases", undefined, 8);
  const rightFaq = categoryBlock("faq", undefined, 8);

  const enterpriseBlocks: FooterBlock[] = FOOTER_DIRECTORY;

  return {
    leftInsights,
    leftNotifications,
    centerBlocks,
    rightUseCases,
    rightFaq,
    enterpriseBlocks,
  };
}

export function SiteFooter() {
  const {
    leftInsights,
    leftNotifications,
    centerBlocks,
    rightUseCases,
    rightFaq,
    enterpriseBlocks,
  } = buildFooterData();

  return (
    <footer className="relative bg-[var(--night)] text-slate-300 border-t border-white/10 mt-6">
      {/* Centered Floating Top Ribbon */}
      <div className="flex justify-center">
        <div className="inline-flex items-center px-6 py-2 rounded-b-2xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-strong)] text-xs font-extrabold tracking-wide text-[var(--on-brand)] shadow-[0_10px_28px_-6px_color-mix(in_srgb,var(--brand)_70%,transparent)]">
          Every Expense, In Plain Sight
        </div>
      </div>

      <div className="w-full px-[var(--gutter)] pt-10 pb-10 sm:pt-12 sm:pb-14 space-y-12">
        {/* Upper 6-Track Architectural Grid (Left Rail + 4 Middle Columns + Right Rail) */}
        <div className="grid gap-10 lg:grid-cols-[260px_1fr_240px] items-start">
          {/* Left Rail: Brand, 4 Highlight Cards, Contact, Insights, Notifications */}
          <div className="space-y-6">
            <div className="space-y-3">
              <Link href="/" aria-label="Finzola Home" className="inline-block">
                <FinzolaLogo variant="dark-bg" size="lg" />
              </Link>
              <p className="text-xs leading-relaxed text-slate-400">
                Every invoice, approval, payment and TDS entry, in one workspace for every company
                you run.
              </p>
            </div>

            <FollowUs />

            {/* 4 Highlight Feature Cards */}
            <div className="space-y-2.5">
              {FEATURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.href}
                    className="relative flex items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.025] p-2.5 hover:border-[var(--brand)]/50 hover:bg-white/[0.04] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="h-8 w-8 rounded-lg bg-[var(--brand)]/15 border border-[var(--brand)]/25 text-sky-400 grid place-items-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <Link
                          href={card.href}
                          className="after:absolute after:inset-0 block text-xs font-bold leading-snug text-white group-hover:text-sky-400"
                        >
                          {pageName(card.href)}
                        </Link>
                        <p className="text-[10px] text-slate-400 leading-tight">{card.subtitle}</p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--brand)]/15 border border-[var(--brand)]/25 text-sky-300">
                      {card.badge}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Direct Contact Link */}
            <div className="pt-1 pb-2 border-y border-white/10 flex items-center gap-2.5 text-xs">
              <Mail className="h-4 w-4 text-sky-400 shrink-0" />
              <Link href="/contact/api-documentation-request" className="font-semibold text-slate-200 hover:text-sky-400 transition-colors">
                {pageName("/contact/api-documentation-request")}
              </Link>
              <span className="text-slate-500 ml-auto text-[11px]">finzola.com</span>
            </div>

            <FooterColumn block={leftInsights} />
            <FooterColumn block={leftNotifications} />
          </div>

          {/* Center 4-Column Product & Documentation Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {centerBlocks.map((block) => (
              <FooterColumn key={block.heading} block={block} />
            ))}
          </div>

          {/* Right Rail: Why Finzola, 2 CTA Pills, Use Cases, FAQ */}
          <div className="space-y-6">
            <div className="space-y-3">
              <SectionHeader title="Why Finzola" />
              <div className="space-y-2.5 pt-1">
                {WHY_FINZOLA_POINTS.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.025] p-3"
                  >
                    <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-200 leading-snug">
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/register-organization"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.03] text-xs font-bold text-white hover:border-sky-400 transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                <span>Register Organization</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>

              <a
                href="https://finzola.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-5 py-2.5 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--brand-strong)] text-xs font-extrabold uppercase tracking-wider text-[var(--on-brand)] shadow-[0_8px_24px_-6px_color-mix(in_srgb,var(--brand)_65%,transparent)] hover:brightness-110 transition-all"
              >
                <span>Sign In</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="space-y-3">
              <SectionHeader title="Install The App" />
              <Link
                href="/trust-and-security/installable-pwa-app"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-3 hover:border-sky-400 transition-colors"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brand)]/15 text-sky-400">
                  <ArrowUpRight className="h-4 w-4 rotate-90" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-white group-hover:text-sky-400">Installable Web App</span>
                  <span className="block text-[11px] text-slate-400">Add Finzola to your phone or desktop from the browser</span>
                </span>
              </Link>
            </div>

            <FooterColumn block={rightUseCases} />
            <FooterColumn block={rightFaq} />
          </div>
        </div>

        {/* Company website and ecosystem directory, below its own line */}
        <div className="border-t-2 border-[var(--brand)]/40 pt-10 columns-2 sm:columns-3 lg:columns-5 gap-8">
          {enterpriseBlocks.map((block) => (
            <div key={block.heading} className="break-inside-avoid pb-8">
              <FooterColumn block={block} />
            </div>
          ))}
        </div>

        {/* Bottom Utility & Copyright Bar */}
        <div className="border-t border-white/10 pt-6 space-y-5 text-xs text-slate-400">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {BOTTOM_LEGAL_LINKS.map((href, idx) => (
                <React.Fragment key={href}>
                  {idx > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                  <Link href={href} className="hover:text-white transition-colors">
                    {pageName(href)}
                  </Link>
                </React.Fragment>
              ))}
              <span aria-hidden="true" className="text-slate-600">·</span>
              <a
                href="https://finzola.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Sign In
              </a>
            </div>

            <PaymentCards />
          </div>

          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-slate-500 pt-4 border-t border-white/10">
            <span>© 2026 Finzola Expense Manager. All Rights Reserved.</span>
            <MadeWith />
          </p>
        </div>
      </div>
    </footer>
  );
}
