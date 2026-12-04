import { CategoryId, PageRecord } from "@/types/page";
import { CATEGORIES } from "@/data/categories";
import { MAIN_AND_COMPANY_PAGES } from "./mainAndCompany";
import { PLATFORM_PAGES } from "./platform";
import { ROLES_PAGES } from "./roles";
import { CAPTURE_PAGES } from "./capture";
import { APPROVALS_PAGES } from "./approvals";
import { PAYMENTS_PAGES } from "./payments";
import { TAX_PAGES } from "./tax";
import { VENDORS_PAGES } from "./vendors";
import { INSIGHTS_PAGES } from "./insights";
import { NOTIFICATIONS_PAGES } from "./notifications";
import { INTEGRATIONS_PAGES } from "./integrations";
import { TRUST_PAGES } from "./trust";
import { CALCULATORS_PAGES } from "./calculators";
import { USE_CASES_PAGES } from "./useCases";
import { GUIDES_PAGES } from "./guides";
import { GLOSSARY_PAGES } from "./glossary";
import { FAQ_LEGAL_PAGES } from "./faqLegal";
import { ARCHITECTURE_PAGES } from "./siteArchitecture";
import { toTitleCase as tc } from "@/lib/text";

const RAW_PAGES: PageRecord[] = [
  ...MAIN_AND_COMPANY_PAGES,
  ...PLATFORM_PAGES,
  ...ROLES_PAGES,
  ...CAPTURE_PAGES,
  ...APPROVALS_PAGES,
  ...PAYMENTS_PAGES,
  ...TAX_PAGES,
  ...VENDORS_PAGES,
  ...INSIGHTS_PAGES,
  ...NOTIFICATIONS_PAGES,
  ...INTEGRATIONS_PAGES,
  ...TRUST_PAGES,
  ...CALCULATORS_PAGES,
  ...USE_CASES_PAGES,
  ...GUIDES_PAGES,
  ...GLOSSARY_PAGES,
  ...FAQ_LEGAL_PAGES,
];

// Existing pages win when the architecture list names the same URL.
const EXISTING_SLUGS = new Set(RAW_PAGES.map((p) => p.slug));
const ADDED_PAGES = ARCHITECTURE_PAGES.filter((p) => !EXISTING_SLUGS.has(p.slug));

// Headings and labels are Title Case; body text stays as written.
function titleCased(page: PageRecord): PageRecord {
  return {
    ...page,
    title: tc(page.title),
    h1: tc(page.h1),
    eyebrow: tc(page.eyebrow),
    categoryLabel: tc(page.categoryLabel),
    keyFacts: page.keyFacts.map((f) => ({ ...f, label: tc(f.label) })),
    sections: page.sections.map((s) => ({
      ...s,
      heading: tc(s.heading),
      callout: s.callout && { ...s.callout, title: tc(s.callout.title) },
      code: s.code && { ...s.code, label: tc(s.code.label) },
      table: s.table && { ...s.table, headers: s.table.headers.map(tc) },
    })),
    walkthroughTitle: page.walkthroughTitle && tc(page.walkthroughTitle),
    walkthroughSteps: page.walkthroughSteps?.map((w) => ({ ...w, step: tc(w.step) })),
    faqs: page.faqs.map((f) => ({ ...f, question: tc(f.question) })),
  };
}

const NAMED: PageRecord[] = [...RAW_PAGES, ...ADDED_PAGES].map((page, index) => ({
  ...titleCased(page),
  pageNumber: index + 1,
}));

// Some short page names repeat in different sections (Legal Terms, Affiliate Terms).
// Their browser titles add the section so search results stay distinct.
const NAME_COUNT = new Map<string, number>();
NAMED.forEach((p) => NAME_COUNT.set(p.title, (NAME_COUNT.get(p.title) ?? 0) + 1));
const SECTION_NAME = new Map(NAMED.map((p) => [p.slug, p.title]));

export const ALL_PAGES: PageRecord[] = NAMED.map((page) => {
  if ((NAME_COUNT.get(page.title) ?? 0) < 2) return page;
  const section = SECTION_NAME.get(`/${page.slug.split("/")[1]}`) ?? page.eyebrow;
  if (!section || section === page.title) return page;
  return { ...page, seoTitle: `${page.title} | ${section} | Finzola Expense Manager` };
});

export const PAGE_BY_SLUG: Record<string, PageRecord> = Object.fromEntries(
  ALL_PAGES.map((p) => [p.slug, p])
);

export const PAGES_BY_CATEGORY: Record<CategoryId, PageRecord[]> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, ALL_PAGES.filter((p) => p.category === c.id)])
) as Record<CategoryId, PageRecord[]>;

export interface SearchIndexItem {
  slug: string;
  title: string;
  categoryLabel: string;
  eyebrow: string;
}

export const SEARCH_INDEX: SearchIndexItem[] = ALL_PAGES.map((p) => ({
  slug: p.slug,
  title: p.title,
  categoryLabel: p.categoryLabel,
  eyebrow: p.eyebrow,
}));

export function getPageBySlug(slug: string): PageRecord | undefined {
  return PAGE_BY_SLUG[slug];
}

export function getRelatedPages(page: PageRecord): PageRecord[] {
  const resolved: PageRecord[] = [];
  for (const s of page.relatedSlugs) {
    const found = PAGE_BY_SLUG[s];
    if (found && found.slug !== page.slug) {
      resolved.push(found);
    }
  }
  // Fill up to 6 with sibling category pages if needed
  if (resolved.length < 6) {
    for (const candidate of PAGES_BY_CATEGORY[page.category]) {
      if (
        candidate.slug !== page.slug &&
        !resolved.some((r) => r.slug === candidate.slug)
      ) {
        resolved.push(candidate);
      }
      if (resolved.length >= 6) break;
    }
  }
  return resolved.slice(0, 6);
}

