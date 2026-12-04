export type CategoryId =
  | "main"
  | "platform"
  | "roles"
  | "capture"
  | "approvals"
  | "payments"
  | "tax"
  | "vendors"
  | "insights"
  | "notifications"
  | "integrations"
  | "trust"
  | "calculators"
  | "use-cases"
  | "guides"
  | "glossary"
  | "faq";

export type LayoutVariant =
  | "home"
  | "hub"
  | "feature"
  | "tax-spec"
  | "role-matrix"
  | "guide"
  | "use-case"
  | "glossary"
  | "calculator"
  | "faq"
  | "legal"
  | "directory"
  | "onboarding";

export interface ContentSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  code?: {
    label: string;
    snippet: string;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageRecord {
  pageNumber: number;
  slug: string;
  category: CategoryId;
  categoryLabel: string;
  layoutVariant: LayoutVariant;
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  lead: string;
  targetAudience: string;
  searchIntent: string;
  sourceRef: string;
  keyFacts: { label: string; value: string }[];
  sections: ContentSection[];
  walkthroughTitle?: string;
  walkthroughSteps?: { step: string; detail: string }[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  calculatorId?: string;
  visualKind?:
    | "lifecycle"
    | "workspace"
    | "capture"
    | "approval"
    | "payment"
    | "tds"
    | "vendor-in"
    | "vendor-ae"
    | "calendar"
    | "digest"
    | "api"
    | "security";
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  hubSlug: string;
  description: string;
  targetCount: number;
  group: "Platform" | "Operations & Tax" | "Developers & Security" | "Tools & Resources";
}

