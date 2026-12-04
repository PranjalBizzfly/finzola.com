import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPageBySlug, getRelatedPages } from "@/data/pages";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { OnboardingForm } from "@/components/forms/OnboardingForm";
import { HeroMockup } from "@/components/pages/HeroMockup";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedPagesGrid } from "@/components/pages/RelatedPagesGrid";
import { CtaPanel } from "@/components/pages/CtaPanel";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { HeroOrbitScene } from "@/components/motion/HeroOrbitScene";

const page = getPageBySlug("/register-organization")!;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.metaDescription,
  alternates: { canonical: "https://finzola.com/register-organization" },
};

export default function RegisterPage() {
  const related = getRelatedPages(page);

  return (
    <main>
      <section className="hero-ref relative overflow-hidden">
        <HeroOrbitScene compact />
        <div className="container-x relative py-12 md:py-16 space-y-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />

          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div className="space-y-5">
              <span className="sec-pill">{page.eyebrow}</span>
              <h1 className="sec-title">{page.h1}</h1>
              <p className="sec-lead">{page.lead}</p>

              <div className="space-y-3 pt-2">
                {page.walkthroughSteps?.map((s, idx) => (
                  <div
                    key={s.step}
                    className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 flex items-start gap-3.5"
                  >
                    <span className="chip-sm shrink-0">0{idx + 1}</span>
                    <div>
                      <p className="font-bold text-sm text-[var(--ink)]">{s.step}</p>
                      <p className="text-xs text-[var(--ink-mute)] mt-0.5">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <HeroMockup page={page} />

              <p className="text-xs text-[var(--ink-mute)]">
                Already have an active workspace?{" "}
                <a
                  href="https://finzola.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[var(--brand)] hover:underline"
                >
                  Sign in at finzola.com/login →
                </a>
              </p>
            </div>

            <OnboardingForm />
          </div>
        </div>
      </section>

      <section className="container-x py-10 md:py-14 space-y-4">
        <RevealOnScroll>
          <FaqAccordion items={page.faqs} title="Onboarding Questions" />
        </RevealOnScroll>
        <p className="text-center">
          <Link href="/pricing" className="text-sm font-bold text-[var(--brand)] hover:underline">
            Pricing →
          </Link>
        </p>
      </section>

      <section className="container-x pb-12">
        <RevealOnScroll>
          <RelatedPagesGrid pages={related} />
        </RevealOnScroll>
      </section>

      <CtaPanel />
    </main>
  );
}

