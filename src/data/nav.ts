import searchIndex from "./searchIndex.json";

// Every menu label is the page's own name, so links, breadcrumbs and URLs always match.
const NAMES = new Map(searchIndex.map((p) => [p.slug, p.title]));

export function pageName(href: string): string {
  const name = NAMES.get(href);
  if (!name) throw new Error(`No page for menu link ${href}`);
  return name;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MegaMenuColumn {
  heading: string;
  hubHref: string;
  hubLabel: string;
  items: NavLinkItem[];
}

export interface MegaMenuGroup {
  id: string;
  label: string;
  columns: MegaMenuColumn[];
}

// A column is one section: its heading is the section page's name, and every link sits under its URL.
const column = (hubHref: string, hrefs?: string[]): MegaMenuColumn => ({
  heading: pageName(hubHref),
  hubHref,
  hubLabel: pageName(hubHref),
  items: (hrefs ?? searchIndex.filter((p) => p.slug.startsWith(`${hubHref}/`)).slice(0, 6).map((p) => p.slug)).map((href) => ({ href, label: pageName(href) })),
});

export const MEGA_MENUS: MegaMenuGroup[] = [
  {
    id: "platform",
    label: "Platform",
    columns: [
      column("/platform", [
        "/platform/workspace-switcher",
        "/platform/role-shaped-dashboard",
        "/platform/new-expense-and-ai-capture",
        "/platform/approvals-queue",
        "/platform/finance-and-payment-queue",
        "/platform/super-admin-console",
      ]),
      column("/roles", [
        "/roles/super-admin-role",
        "/roles/org-admin-role",
        "/roles/maker-role",
        "/roles/approver-role",
        "/roles/finance-role",
        "/roles/personal-spend-limits",
      ]),
      column("/capture", [
        "/capture/ai-invoice-reading",
        "/capture/indian-gst-invoice-ocr",
        "/capture/uae-vat-invoice-ocr",
        "/capture/duplicate-invoice-checks",
        "/capture/custom-payees-with-upi",
        "/capture/invoice-age-limits",
      ]),
    ],
  },
  {
    id: "operations",
    label: "Operations",
    columns: [
      column("/approvals", [
        "/approvals/single-screen-approval",
        "/approvals/auto-approval-within-limits",
        "/approvals/manual-edits-policy",
        "/approvals/no-self-approval-rule",
        "/approvals/org-admin-approval-toggle",
        "/approvals/required-rejection-reasons",
      ]),
      column("/payments", [
        "/payments/awaiting-payment-queue",
        "/payments/attaching-payment-proof",
        "/payments/petty-cash-monthly-pool",
        "/payments/vendor-payments-pool",
        "/payments/petty-cash-top-up-requests",
        "/payments/database-fund-verification",
      ]),
      column("/tax", [
        "/tax/tds-challan-and-deposits",
        "/tax/section-194c-contractors",
        "/tax/section-194j-professional",
        "/tax/uae-vat-and-trn-compliance",
      ]),
      column("/vendors", [
        "/vendors/india-gst-ready-vendors",
        "/vendors/uae-vat-ready-vendors",
      ]),
    ],
  },
  {
    id: "insights",
    label: "Insights",
    columns: [
      column("/insights", [
        "/insights/live-role-dashboard",
        "/insights/payment-calendar-overview",
        "/insights/role-formatted-excel-exports",
        "/insights/scheduled-email-reports",
        "/insights/vendor-spending-totals",
        "/insights/whole-company-super-exports",
      ]),
      column("/integrations", [
        "/integrations/data-platform-api",
        "/integrations/scoped-api-keys",
        "/integrations/expenses-gateway-endpoint",
        "/integrations/external-expense-webhook",
        "/integrations/smtp-and-cloud-storage",
        "/integrations/super-admin-onboarding",
      ]),
      column("/notifications", [
        "/notifications/bundled-email-digests",
        "/notifications/deep-email-links",
      ]),
      column("/trust-and-security", [
        "/trust-and-security/company-data-isolation",
        "/trust-and-security/server-side-business-rules",
        "/trust-and-security/installable-pwa-app",
        "/trust-and-security/otp-and-account-security",
      ]),
    ],
  },
  {
    id: "calculators",
    label: "Calculators",
    columns: [
      column("/calculators", [
        "/calculators/tds-and-net-payable-calculator",
        "/calculators/indian-gst-breakdown-calculator",
        "/calculators/uae-5-vat-calculator",
        "/calculators/gross-up-tds-calculator",
        "/calculators/section-194c-calculator",
        "/calculators/section-194j-calculator",
        "/calculators/petty-cash-burn-calculator",
        "/calculators/vendor-pool-runway-calculator",
        "/calculators/batch-net-payable-calculator",
        "/calculators/invoice-age-and-overdue-calculator",
        "/calculators/currency-reference-estimator",
        "/calculators/category-spend-allocation-calculator",
      ]),
    ],
  },
  {
    id: "resources",
    label: "Resources",
    columns: [
      column("/use-cases", [
        "/use-cases/multi-company-holding-groups",
        "/use-cases/india-uae-operations",
      ]),
      column("/guides", [
        "/guides/registering-an-organization",
        "/guides/submitting-a-gst-invoice",
        "/guides/recording-tds-challans",
        "/guides/reading-payment-calendar",
      ]),
      column("/glossary"),
      column("/faq"),
    ],
  },
];

// Which header menu to highlight for a given URL.
export function activeMenuFor(pathname: string): string | null {
  if (pathname === "/") return "home";
  if (pathname === "/pricing") return "pricing";
  if (pathname === "/contact") return "contact";
  const section = pathname.split("/")[1];
  if (["platform", "roles", "capture"].includes(section)) return "platform";
  if (["approvals", "payments", "tax", "vendors"].includes(section)) return "operations";
  if (["insights", "integrations", "notifications", "trust-and-security"].includes(section)) return "insights";
  if (section === "calculators") return "calculators";
  return "resources";
}
