import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, KeyRound, Building2, LogIn } from "lucide-react";
import { getPageBySlug, getRelatedPages } from "@/data/pages";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { ContactInquiryForm } from "@/components/forms/ContactInquiryForm";
import { HeroMockup } from "@/components/pages/HeroMockup";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { RelatedPagesGrid } from "@/components/pages/RelatedPagesGrid";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { HeroOrbitScene } from "@/components/motion/HeroOrbitScene";

const page = getPageBySlug("/contact")!;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.metaDescription,
  alternates: { canonical: "https://finzola.com/contact" },
};

export default function ContactPage() {
  const related = getRelatedPages(page);

  return (
    <main>
      <section className="hero-ref relative overflow-hidden">
        <HeroOrbitScene compact />
        <div className="container-x relative py-12 md:py-16 space-y-6">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />

          <div className="grid gap-10 lg:grid-cols-2 items-start">
            <div className="space-y-6">
              <span className="sec-pill">{page.eyebrow}</span>
              <h1 className="sec-title">{page.h1}</h1>
              <p className="sec-lead">{page.lead}</p>

              <div className="grid gap-4">
                <Link
                  href="/register-organization"
                  className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex items-start gap-4"
                >
                  <div className="ic-soft">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-bold text-base text-[var(--ink)]">
                      Register A New Organization
                    </h2>
                    <p className="text-xs text-[var(--ink-mute)]">
                      Submit entity details and primary admin credentials for Super Admin approval.
                    </p>
                  </div>
                </Link>

                <a
                  href="https://finzola.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex items-start gap-4"
                >
                  <div className="ic-soft">
                    <LogIn className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-bold text-base text-[var(--ink)] flex items-center gap-1.5">
                      Sign In To Existing Workspace
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--brand)]" />
                    </h2>
                    <p className="text-xs text-[var(--ink-mute)]">
                      Access your active companies, approvals, or finance queue at finzola.com/login.
                    </p>
                  </div>
                </a>

                <Link
                  href="/contact/api-documentation-request"
                  className="card-lift rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 flex items-start gap-4"
                >
                  <div className="ic-soft">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-bold text-base text-[var(--ink)]">
                      Full Data Platform API Documentation
                    </h2>
                    <p className="text-xs text-[var(--ink-mute)]">
                      Available on request for BI, accounting, and data warehouse integrations.
                    </p>
                  </div>
                </Link>
              </div>
              <HeroMockup page={page} />
            </div>

            <ContactInquiryForm />
          </div>
        </div>
      </section>

      <section className="container-x py-10 md:py-14">
        <RevealOnScroll>
          <FaqAccordion items={page.faqs} title="Frequently Asked Contact Questions" />
        </RevealOnScroll>
      </section>

      <section className="container-x pb-14">
        <RevealOnScroll>
          <RelatedPagesGrid pages={related} />
        </RevealOnScroll>
      </section>
    </main>
  );
}

