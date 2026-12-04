import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PAGES, PAGES_BY_CATEGORY, getPageBySlug, getRelatedPages } from "@/data/pages";
import { PageRenderer } from "@/components/pages/PageRenderer";

const RESERVED_SLUGS = new Set(["/", "/register-organization", "/contact", "/site-map"]);

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAGES.filter((p) => !RESERVED_SLUGS.has(p.slug)).map((p) => ({
    slug: p.slug.replace(/^\//, "").split("/"),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = `/${slug.join("/")}`;
  const page = getPageBySlug(fullSlug);
  if (!page) return {};

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `https://finzola.com${page.slug}`,
    },
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: `https://finzola.com${page.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.metaDescription,
    },
  };
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = `/${slug.join("/")}`;
  const page = getPageBySlug(fullSlug);

  if (!page) {
    notFound();
  }

  const childPages =
    page.layoutVariant === "hub"
      ? PAGES_BY_CATEGORY[page.category].filter((p) => p.slug !== page.slug)
      : [];

  const relatedPages = getRelatedPages(page);

  return (
    <PageRenderer
      page={page}
      childPages={childPages}
      relatedPages={relatedPages}
    />
  );
}

