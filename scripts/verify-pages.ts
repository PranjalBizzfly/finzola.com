import { ALL_PAGES, PAGE_BY_SLUG, PAGES_BY_CATEGORY } from "../src/data/pages";
import { CATEGORIES } from "../src/data/categories";
import { MEGA_MENUS } from "../src/data/nav";

console.log("=== FINZOLA 300-PAGE INVENTORY VERIFICATION ===");
console.log("Total pages:", ALL_PAGES.length);

for (const cat of CATEGORIES) {
  const actual = PAGES_BY_CATEGORY[cat.id].length;
  const diff = actual - cat.targetCount;
  console.log(
    `${cat.id.padEnd(15)} target=${String(cat.targetCount).padStart(2)} actual=${String(actual).padStart(2)} ${diff === 0 ? "OK" : `DIFF(${diff > 0 ? "+" : ""}${diff})`}`
  );
}

// Check duplicates
const seenSlugs = new Set<string>();
const seenTitles = new Set<string>();
const seenSeoTitles = new Set<string>();
const seenDescs = new Set<string>();
const errors: string[] = [];

for (const p of ALL_PAGES) {
  if (seenSlugs.has(p.slug)) errors.push(`Duplicate slug: ${p.slug}`);
  seenSlugs.add(p.slug);

  // short names may repeat across sections; the browser title must still be unique
  seenTitles.add(p.title);

  if (seenSeoTitles.has(p.seoTitle)) errors.push(`Duplicate seoTitle: ${p.seoTitle} (${p.slug})`);
  seenSeoTitles.add(p.seoTitle);

  if (seenDescs.has(p.metaDescription)) errors.push(`Duplicate metaDescription on ${p.slug}`);
  seenDescs.add(p.metaDescription);

  for (const rel of p.relatedSlugs) {
    if (!PAGE_BY_SLUG[rel]) {
      errors.push(`Broken relatedSlug "${rel}" on ${p.slug}`);
    }
  }
}

for (const group of MEGA_MENUS) {
  for (const col of group.columns) {
    if (!PAGE_BY_SLUG[col.hubHref]) {
      errors.push(`Broken MegaMenu hubHref "${col.hubHref}"`);
    }
    for (const item of col.items) {
      if (!PAGE_BY_SLUG[item.href]) {
        errors.push(`Broken MegaMenu link "${item.href}"`);
      }
    }
  }
}

if (ALL_PAGES.length < 300) {
  errors.push(`Expected at least 300 pages, got ${ALL_PAGES.length}`);
}

console.log("\nErrors found:", errors.length);
if (errors.length > 0) {
  console.log(errors.join("\n"));
  process.exit(1);
}
console.log("ALL CHECKS PASSED!");
