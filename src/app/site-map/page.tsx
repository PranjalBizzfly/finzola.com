import React from "react";
import type { Metadata } from "next";
import { CATEGORIES } from "@/data/categories";
import { PAGES_BY_CATEGORY, getPageBySlug } from "@/data/pages";
import { Breadcrumbs } from "@/components/pages/Breadcrumbs";
import { DirectoryClient } from "@/components/pages/DirectoryClient";
import { CtaPanel } from "@/components/pages/CtaPanel";
import { HeroOrbitScene } from "@/components/motion/HeroOrbitScene";

const page = getPageBySlug("/site-map")!;

export const metadata: Metadata = {
  title: page.seoTitle,
  description: page.metaDescription,
  alternates: { canonical: "https://finzola.com/site-map" },
};

export default function SiteMapPage() {
  const groups = CATEGORIES.map((cat) => ({
    id: cat.id,
    name: cat.name,
    hubSlug: cat.hubSlug,
    pages: PAGES_BY_CATEGORY[cat.id].map((p) => ({
      pageNumber: p.pageNumber,
      slug: p.slug,
      title: p.title,
    })),
  }));

  const totalPages = groups.reduce((sum, g) => sum + g.pages.length, 0);

  return (
    <main>
      <section className="hero-ref relative overflow-hidden">
        <HeroOrbitScene compact />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="container-x relative py-10 md:py-14 space-y-5">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />
          <div className="space-y-3.5 max-w-2xl">
            <span className="sec-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
              Directory
            </span>
            <h1 className="sec-title">Every Page, In One Place</h1>
            <p className="sec-lead">
              {totalPages} pages across {groups.length} sections. Filter by section, or type to find a page by name.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-10 md:py-12">
        <DirectoryClient groups={groups} />
      </section>

      <CtaPanel />
    </main>
  );
}
