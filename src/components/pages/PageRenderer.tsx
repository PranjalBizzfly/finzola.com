import React from "react";
import Link from "next/link";
import { ArrowRight, Check, FileText } from "lucide-react";
import { IndexList } from "../sections/IndexList";
import { CalculatorExplorer } from "./CalculatorExplorer";
import { SectionHead } from "../sections/SectionHead";
import { PageRecord } from "@/types/page";
import { CATEGORY_MAP } from "@/data/categories";
import { Breadcrumbs } from "./Breadcrumbs";
import { HeroMockup } from "./HeroMockup";
import { getPageBySlug } from "@/data/pages";
import { OnThisPageToc } from "./OnThisPageToc";
import { FaqAccordion } from "./FaqAccordion";
import { RelatedPagesGrid } from "./RelatedPagesGrid";
import { CtaPanel } from "./CtaPanel";
import { CalculatorWorkspace } from "../calculators/CalculatorWorkspace";
import { ContactInquiryForm } from "../forms/ContactInquiryForm";
import { JsonLd } from "../seo/JsonLd";
import { RevealOnScroll } from "../motion/RevealOnScroll";

export function PageRenderer({
  page,
  childPages,
  relatedPages,
}: {
  page: PageRecord;
  childPages: PageRecord[];
  relatedPages: PageRecord[];
}) {
  const categoryMeta = CATEGORY_MAP[page.category];
  const isHub = page.layoutVariant === "hub";
  const isCalc = page.layoutVariant === "calculator";

  // Home, then every parent page in the URL, then this page: all by their page names.
  const segments = page.slug.split("/").slice(1, -1);
  const parents = segments
    .map((_, i) => getPageBySlug(`/${segments.slice(0, i + 1).join("/")}`))
    .filter((p): p is PageRecord => Boolean(p));
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...parents.map((p) => ({ label: p.title, href: p.slug })),
    { label: page.title },
  ];

  // Three short highlights for the hero, taken from the page's own section headings.
  const highlights = page.sections
    .map((s) => s.heading)
    .filter((h) => h.length <= 34)
    .slice(0, 3);

  const tocItems = [
    ...page.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(page.walkthroughSteps?.length ? [{ id: "walkthrough", label: page.walkthroughTitle || "Workflow Walkthrough" }] : []),
    ...(isHub && childPages.length > 0 ? [{ id: "directory", label: `Explore ${categoryMeta.shortName}` }] : []),
    ...(page.faqs.length > 0 ? [{ id: "faqs", label: "Frequently Asked Questions" }] : []),
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.label,
        ...(b.href ? { item: `https://finzola.com${b.href}` } : {}),
      })),
    },
    ...(page.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: page.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <main>
      <JsonLd data={jsonLd} />

      {/* Hero Band */}
      <section className="hero-ref inner-hero relative overflow-hidden">
        <div className="container-x relative py-10 md:py-14 space-y-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-center">
            <div className="inner-hero-copy space-y-6">
              <p className="inner-hero-kicker">
                <span className="live-dot" aria-hidden="true" />
                {page.eyebrow}
              </p>
              <h1 className="display-2 !text-[clamp(2.3rem,5.2vw,4.2rem)] !leading-[1.02]">{page.h1}</h1>
              <p className="text-lg md:text-xl leading-relaxed text-[var(--ink-mute)] max-w-2xl">{page.lead}</p>

              <div className="flex flex-wrap gap-3">
                <Link href={isCalc ? "#calculator" : "/register-organization"} className="btn-primary text-sm">
                  {isCalc ? "Start Calculating" : "Register Organization"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {page.sections[0] && (
                  <a href={`#${page.sections[0].id}`} className="btn-outline text-sm">
                    See What&apos;s Inside
                  </a>
                )}
              </div>

              {highlights.length > 0 && (
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[var(--ink-soft)]">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              {page.keyFacts.length > 0 && (
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                  {page.keyFacts.slice(0, 3).map((fact) => (
                    <div key={fact.label} className="inner-hero-fact">
                      <dd className="font-[family-name:var(--font-display)] font-extrabold text-base md:text-lg tracking-tight leading-tight text-[var(--ink)]">
                        {fact.value}
                      </dd>
                      <dt className="mt-0.5 text-[11px] font-semibold text-[var(--ink-mute)]">{fact.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <HeroMockup page={page} />
          </div>
        </div>
      </section>

      {/* Interactive Calculator Area when layoutVariant === "calculator" */}
      {isCalc && (
        <section id="calculator" className="container-x pt-12 scroll-mt-24">
          <RevealOnScroll>
            <CalculatorWorkspace calculatorId={page.calculatorId} />
          </RevealOnScroll>
        </section>
      )}

      {/* Interactive Contact Form on /contact/* pages */}
      {page.slug.startsWith("/contact/") && (
        <section className="container-x pt-12 max-w-3xl">
          <RevealOnScroll>
            <ContactInquiryForm
              defaultTopic={
                page.slug.includes("api")
                  ? "Full API Documentation Request"
                  : "Organization Onboarding"
              }
            />
          </RevealOnScroll>
        </section>
      )}

      {/* Main Content + Sticky Right TOC */}
      <section className="container-x py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] items-start">
          <article className="space-y-12 min-w-0">
            {page.sections.map((sec, sIdx) => (
              <RevealOnScroll key={sec.id}>
                <section id={sec.id} className="scroll-mt-24 space-y-5 border-t border-[var(--line)] pt-8">
                  <p className="font-mono text-sm text-[var(--brand)]">{String(sIdx + 1).padStart(2, "0")}</p>
                  <h2 className="text-3xl md:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[var(--ink)] font-[family-name:var(--font-display)] text-balance">
                    {sec.heading}
                  </h2>
                  {sec.body.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "text-lg md:text-xl leading-relaxed text-[var(--ink)]"
                          : "text-base leading-relaxed text-[var(--ink-soft)]"
                      }
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="grid sm:grid-cols-2 gap-x-8 border-t border-[var(--line)]">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={b}
                          className="flex items-start gap-4 border-b border-[var(--line)] py-4 text-[15px] text-[var(--ink-soft)]"
                        >
                          <span className="font-mono text-xs text-[var(--ink-mute)] pt-1 shrink-0">
                            {String(bIdx + 1).padStart(2, "0")}
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                {sec.table && (
                  <div className="tbl-card overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[var(--bg-alt)] border-b border-[var(--line)]">
                          {sec.table.headers.map((h) => (
                            <th
                              key={h}
                              className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-mute)]"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, idx) => (
                          <tr
                            key={idx}
                            className="border-t border-[var(--line)] hover:bg-[var(--brand-soft)]/30 transition-colors"
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[var(--ink)]" : "text-[var(--ink-soft)]"}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.code && (
                  <div className="rounded-2xl overflow-hidden border border-[var(--line)] bg-[#071324] text-sky-100">
                    <div className="px-4 py-2 border-b border-white/10 text-xs font-mono font-bold text-sky-300">
                      {sec.code.label}
                    </div>
                    <pre className="p-4 text-xs md:text-sm font-mono overflow-x-auto leading-relaxed">
                      {sec.code.snippet}
                    </pre>
                  </div>
                )}

                {sec.callout && (
                  <div className="rounded-2xl border border-[var(--brand)]/30 bg-[var(--brand-soft)] p-5 space-y-1.5">
                    <p className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[var(--brand)]" />
                      {sec.callout.title}
                    </p>
                    <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
                      {sec.callout.text}
                    </p>
                  </div>
                )}
              </section>
              </RevealOnScroll>
            ))}

            {/* Practical Walkthrough */}
            {page.walkthroughSteps && page.walkthroughSteps.length > 0 && (
              <RevealOnScroll>
                <section id="walkthrough" className="scroll-mt-24 space-y-4">
                  <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--ink)] font-[family-name:var(--font-display)]">
                    {page.walkthroughTitle || "How It Works in Practice"}
                  </h2>
                  <ol className="relative ml-4 border-l-2 border-dashed border-[var(--line)] space-y-8 pt-2">
                    {page.walkthroughSteps.map((w, idx) => (
                      <li key={w.step} className="relative pl-8">
                        <span className="absolute -left-[17px] top-0 grid h-8 w-8 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] font-mono text-xs font-bold ring-4 ring-[var(--bg)]">
                          {idx + 1}
                        </span>
                        <h3 className="font-extrabold text-lg text-[var(--ink)]">{w.step}</h3>
                        <p className="mt-1 text-[15px] text-[var(--ink-mute)] leading-relaxed max-w-2xl">{w.detail}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              </RevealOnScroll>
            )}

            {/* Hub Child Directory */}
            {isHub && childPages.length > 0 && (
              <RevealOnScroll>
                <section id="directory" className="scroll-mt-24 space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--ink)] font-[family-name:var(--font-display)]">
                      All Pages In {categoryMeta.shortName} ({childPages.length})
                    </h2>
                  </div>
                  {page.slug === "/calculators" ? (
                    <CalculatorExplorer items={childPages.map((cp) => ({ slug: cp.slug, title: cp.title, lead: cp.lead }))} />
                  ) : (
                    <IndexList items={childPages.map((cp) => ({ href: cp.slug, title: cp.title, note: cp.lead }))} />
                  )}
                </section>
              </RevealOnScroll>
            )}
          </article>

          {/* Sticky Sidebar */}
          <aside className="lg:sticky lg:top-24 space-y-5">
            <OnThisPageToc items={tocItems} />

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-mute)]">
                Verified Reference
              </span>
              <p className="text-xs text-[var(--ink-soft)] leading-relaxed">
                <strong>Source:</strong> {page.sourceRef}
              </p>
              <p className="text-xs text-[var(--ink-mute)]">
                <strong>Audience:</strong> {page.targetAudience}
              </p>
              <div className="pt-1">
                <Link href="/site-map" className="text-xs font-bold text-[var(--brand)] hover:underline">
                  View Complete Page Index →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {page.faqs.length > 0 && (
        <section className="container-x pb-16">
          <div className="grid gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <div className="lg:sticky lg:top-28 self-start">
              <SectionHead label="Questions" title="Asked About This Page" />
            </div>
            <FaqAccordion items={page.faqs} />
          </div>
        </section>
      )}

      {/* Related Pages */}
      <section className="container-x pb-12">
        <RevealOnScroll>
          <RelatedPagesGrid pages={relatedPages} />
        </RevealOnScroll>
      </section>

      <CtaPanel />
    </main>
  );
}

