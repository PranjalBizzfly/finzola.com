import type { MetadataRoute } from "next";
import { ALL_PAGES } from "@/data/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.map((page) => ({
    url: `https://finzola.com${page.slug === "/" ? "" : page.slug}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: "monthly",
    priority:
      page.slug === "/"
        ? 1.0
        : page.layoutVariant === "hub" || page.layoutVariant === "calculator"
        ? 0.85
        : 0.7,
  }));
}

