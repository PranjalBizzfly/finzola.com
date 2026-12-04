import { CategoryId, ContentSection, FaqItem, LayoutVariant, PageRecord } from "@/types/page";
import { CATEGORY_MAP } from "@/data/categories";

export interface TopicBlueprint {
  slug: string;
  title: string;
  eyebrow: string;
  h1: string;
  lead: string;
  layoutVariant?: LayoutVariant;
  targetAudience: string;
  searchIntent: string;
  sourceRef: string;
  keyFacts: { label: string; value: string }[];
  overviewParagraphs: string[];
  capabilitiesTitle: string;
  capabilities: string[];
  controlsTitle?: string;
  controlsParagraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  code?: {
    label: string;
    snippet: string;
  };
  callout?: {
    title: string;
    text: string;
  };
  walkthroughTitle?: string;
  walkthroughSteps: { step: string; detail: string }[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  calculatorId?: string;
  visualKind?: PageRecord["visualKind"];
}

export function createPage(
  category: CategoryId,
  bp: TopicBlueprint,
  pageNumber = 0
): PageRecord {
  const catMeta = CATEGORY_MAP[category];
  const sections: ContentSection[] = [
    {
      id: "overview",
      heading: `${bp.title}: Purpose & Context`,
      body: bp.overviewParagraphs,
      callout: bp.callout,
    },
    {
      id: "capabilities",
      heading: bp.capabilitiesTitle,
      body: [
        `Inside Finzola Expense Manager, ${bp.title.toLowerCase()} is structured so finance, operations, and leadership teams work from one source of truth across every company entity.`,
      ],
      bullets: bp.capabilities,
      table: bp.table,
    },
    {
      id: "controls",
      heading: bp.controlsTitle ?? `Governance, Validation & Database Rules`,
      body: bp.controlsParagraphs,
      code: bp.code,
    },
  ];

  const cleanMeta =
    bp.lead.length > 158 ? `${bp.lead.slice(0, 155).trimEnd()}...` : bp.lead;

  return {
    pageNumber,
    slug: bp.slug,
    category,
    categoryLabel: catMeta.shortName,
    layoutVariant: bp.layoutVariant ?? "feature",
    title: bp.title,
    seoTitle: `${bp.title} | Finzola Expense Manager`,
    metaDescription: cleanMeta,
    h1: bp.h1,
    eyebrow: bp.eyebrow,
    lead: bp.lead,
    targetAudience: bp.targetAudience,
    searchIntent: bp.searchIntent,
    sourceRef: bp.sourceRef,
    keyFacts: bp.keyFacts,
    sections,
    walkthroughTitle: bp.walkthroughTitle ?? `${bp.title} Step-by-Step`,
    walkthroughSteps: bp.walkthroughSteps,
    faqs: bp.faqs,
    relatedSlugs: bp.relatedSlugs,
    calculatorId: bp.calculatorId,
    visualKind: bp.visualKind,
  };
}
