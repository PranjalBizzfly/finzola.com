import { PageRecord } from "@/types/page";
import { createPage, TopicBlueprint } from "./builder";

const TOPICS: TopicBlueprint[] = [
  {
    slug: "/integrations",
    title: "Integrations",
    eyebrow: "10 / Integrations & API",
    h1: "Your Expense Data, Where You Need It",
    lead: "Connect Finzola in both directions: read scoped expense data through a hashed Bearer API, ingest external expenses via webhook, and administer global infrastructure.",
    layoutVariant: "hub",
    targetAudience: "Developers, BI teams, and Super Admins",
    searchIntent: "Finzola Data Platform API, webhooks, and Super Admin tools",
    sourceRef: "Finzola Product Overview PDF pp. 11-12",
    keyFacts: [
      { label: "Outbound", value: "Data Platform API" },
      { label: "Inbound", value: "External Webhook" },
      { label: "Scopes", value: "7 Data Types" },
    ],
    overviewParagraphs: [
      "Finzola fits cleanly into your wider finance and data stack. BI tools, accounting systems, and data warehouses pull structured data through scoped API keys, while external systems push expenses in through per-company webhooks.",
      "Meanwhile, the Super Admin console manages company onboarding, global defaults, SMTP, cloud file storage, and HTML email templates.",
    ],
    capabilitiesTitle: "Connectivity & Administration",
    capabilities: [
      "Data Platform API with 7 detailed scopes and multi-company selection.",
      "One-time revealed API keys stored only as secure hashes with instant revocation.",
      "Per-company External Expense Webhook URL & key with separate synced listing.",
      "Super Admin onboarding, global defaults, SMTP/email, cloud storage, and email templates.",
    ],
    controlsParagraphs: [
      "Every API response restricts strictly to the companies authorized for that key.",
    ],
    code: {
      label: "Data Platform API, Example Request",
      snippet: `GET /functions/v1/api-gateway/expenses\nAuthorization: Bearer <your-api-key>\n\n# 200 OK, only the companies this key is allowed to see\n[ { "invoice_number": "...", "status": "approved", ... } ]`,
    },
    walkthroughSteps: [
      { step: "Provision Key or Webhook", detail: "Generate API key in Super Admin or webhook in /external-data." },
      { step: "Scope Access", detail: "Pick exact data scopes and companies." },
      { step: "Sync Bidirectionally", detail: "Read approved data via API or push expenses via webhook." },
      { step: "Audit & Revoke", detail: "Monitor logs and revoke credentials instantly." },
    ],
    faqs: [
      {
        question: "How is full API documentation obtained?",
        answer: "Per Finzola's Product Overview (p. 12), full API documentation is available on request.",
      },
    ],
    relatedSlugs: ["/integrations/data-platform-api", "/integrations/scoped-api-keys", "/integrations/external-expense-webhook", "/integrations/super-admin-onboarding"],
    visualKind: "api",
  },
  {
    slug: "/integrations/data-platform-api",
    title: "Data Platform API",
    eyebrow: "Outbound Connectivity",
    h1: "Read Finzola Expense, Approval & Vendor Data Through a Scoped API",
    lead: "Create dedicated API keys for BI tools, accounting systems, and data warehouses, choosing exact data scopes and authorized companies.",
    targetAudience: "Data engineers, BI developers, and Super Admins",
    searchIntent: "Finzola Data Platform API architecture",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Auth", value: "Bearer <your-api-key>" },
      { label: "Gateway", value: "/functions/v1/api-gateway/*" },
      { label: "Storage", value: "Hashed Only" },
    ],
    overviewParagraphs: [
      "Rather than granting one blanket admin token to every third-party integration, Finzola issues purpose-built API keys per outside platform.",
    ],
    capabilitiesTitle: "API Security & Control",
    capabilities: [
      "Separate API key per external BI, accounting, or warehouse platform.",
      "7 selectable scopes: expenses, approvals, finance, vendors, users, organizations, logs.",
      "Multi-company selection with select-all / deselect-all.",
      "Keys shown once on creation, stored as a hash, and revocable anytime.",
    ],
    controlsParagraphs: [
      "Every gateway response automatically filters strictly to the companies attached to the authenticating key.",
    ],
    code: {
      label: "Read Approved Expenses",
      snippet: `GET /functions/v1/api-gateway/expenses\nAuthorization: Bearer <your-api-key>`,
    },
    walkthroughSteps: [
      { step: "Open Data Platforms", detail: "Navigate to /super-admin/data-platforms." },
      { step: "Pick Scopes & Companies", detail: "Select allowed data types and entities." },
      { step: "Copy Key Once", detail: "Store secret safely in your integration vault." },
      { step: "Query Gateway", detail: "Call endpoint with Bearer authorization." },
    ],
    faqs: [
      {
        question: "Can I view a forgotten API key again later in Finzola?",
        answer: "No. Keys are shown only once at creation and stored solely as a secure hash; revoke and issue a new key if lost.",
      },
    ],
    relatedSlugs: ["/integrations/scoped-api-keys", "/integrations/expenses-gateway-endpoint", "/contact/api-documentation-request"],
    visualKind: "api",
  },
  {
    slug: "/integrations/scoped-api-keys",
    title: "Scoped API Keys",
    eyebrow: "Least-Privilege Access",
    h1: "Limit Every API Key to Exact Data Types & Companies",
    lead: "Pick any combination of expenses, approvals, finance, vendors, users, organizations, and logs when setup external keys.",
    targetAudience: "Security architects and Super Admins",
    searchIntent: "API key scopes in Finzola Data Platform API",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Total Scopes", value: "7 Detailed Scopes" },
      { label: "Multi-Company", value: "Select / Deselect All" },
      { label: "Revocation", value: "Instant" },
    ],
    overviewParagraphs: [
      "An accounting connector might only need expenses, finance, and vendors, while a security SIEM only needs logs. Detailed scopes enforce least privilege across every integration.",
    ],
    capabilitiesTitle: "7 Supported API Scopes",
    capabilities: [
      "expenses & approvals for spend and review records.",
      "finance & vendors for payment settlements, TDS, and supplier masters.",
      "users, organizations & logs for identity, entity, and audit feeds.",
    ],
    controlsParagraphs: [
      "Every scope pairs with company-level filtering so keys never cross company boundaries unintentionally.",
    ],
    walkthroughSteps: [
      { step: "Name External Platform", detail: "Label key for BI tool or accounting sync." },
      { step: "Check Scopes", detail: "Select strictly required data categories." },
      { step: "Assign Companies", detail: "Use select-all or pick individual companies." },
      { step: "Issue Key", detail: "Save hash-protected key securely." },
    ],
    faqs: [
      {
        question: "What are all seven scopes supported on Finzola API keys?",
        answer: "expenses, approvals, finance, vendors, users, organizations, and logs.",
      },
    ],
    relatedSlugs: ["/integrations/data-platform-api", "/integrations/api-key-hashing-one-time-display-and-instant-revocation"],
    visualKind: "api",
  },
  {
    slug: "/integrations/multi-company-api-key-scoping",
    title: "Multi-Company API Key Scoping",
    eyebrow: "Entity Isolation",
    h1: "One API Key Can Span Selected Companies With Select-All Controls",
    lead: "Grant regional BI warehouses access to specific subsidiaries, or all companies at once, while keeping responses strictly bounded.",
    targetAudience: "Group IT and data platform teams",
    searchIntent: "Multi-company API key scoping in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Selection", value: "Per-Company or All" },
      { label: "UI Control", value: "Select All / Deselect All" },
      { label: "Filter", value: "Enforced Per Response" },
    ],
    overviewParagraphs: [
      "Regional finance teams may run separate BI dashboards for India vs. the UAE, while group headquarters builds one consolidated warehouse. Finzola lets each key select exact target entities.",
    ],
    capabilitiesTitle: "Multi-Company Key Features",
    capabilities: [
      "Quick select all / deselect all controls when issuing keys.",
      "Every API response strictly filtered to key's allowed companies.",
      "Zero cross-entity leakage outside authorized scope.",
    ],
    controlsParagraphs: [
      "Company scoping applies across every endpoint accessible to the key.",
    ],
    walkthroughSteps: [
      { step: "Open Key Creator", detail: "Choose target platform." },
      { step: "Select Companies", detail: "Pick India entities, UAE entities, or all." },
      { step: "Set Scopes", detail: "Pick expenses, finance, vendors, etc." },
      { step: "Confirm Isolation", detail: "Gateway returns only allowed company rows." },
    ],
    faqs: [
      {
        question: "Can one API key cover several companies simultaneously?",
        answer: "Yes. One key can cover several companies with select all / deselect all support, and every response is limited to those companies.",
      },
    ],
    relatedSlugs: ["/integrations/scoped-api-keys", "/trust-and-security/company-data-isolation"],
    visualKind: "api",
  },
  {
    slug: "/integrations/api-key-hashing-one-time-display-and-instant-revocation",
    title: "API Key Hashing, One-Time Display & Instant Revocation",
    eyebrow: "Credential Security",
    h1: "Keys Shown Once, Stored as Secure Hashes & Revocable Instantly",
    lead: "Protect automated integrations with zero-plaintext credential storage and immediate kill-switch revocation.",
    targetAudience: "Security engineers and Super Admins",
    searchIntent: "Finzola API key hashing and revocation security",
    sourceRef: "Finzola Product Overview PDF pp. 12-13",
    keyFacts: [
      { label: "Reveal", value: "Shown Once Only" },
      { label: "Storage", value: "Secure Hash Only" },
      { label: "Revoke", value: "Instant" },
    ],
    overviewParagraphs: [
      "Plaintext API keys inside databases create unnecessary risk. Finzola displays a newly generated key exactly once, stores only its cryptographic hash, and allows instant revocation.",
    ],
    capabilitiesTitle: "Credential Protections",
    capabilities: [
      "One-time key reveal prevents shoulder-surfing or stale admin exposure.",
      "Only hashed key digests persist in storage.",
      "Instant revocation blocks compromised or retired connectors immediately.",
    ],
    controlsParagraphs: [
      "Dedicated keys per platform mean revoking one tool leaves other integrations unaffected.",
    ],
    walkthroughSteps: [
      { step: "Generate Key", detail: "Copy token from one-time modal." },
      { step: "Store in Secrets Manager", detail: "Save securely in BI or ETL config." },
      { step: "Rotate Periodically", detail: "Create fresh key and retire old one." },
      { step: "Revoke Immediately", detail: "Kill access anytime with zero delay." },
    ],
    faqs: [
      {
        question: "Are API keys recoverable if lost after creation?",
        answer: "No, because keys are shown once and stored only as a secure hash, you revoke the old key and issue a new one.",
      },
    ],
    relatedSlugs: ["/trust-and-security/secure-api-access-architecture", "/integrations/data-platform-api"],
    visualKind: "security",
  },
  {
    slug: "/integrations/expenses-gateway-endpoint",
    title: "Expenses Gateway Endpoint",
    eyebrow: "API Reference Example",
    h1: "Read Approved Expenses via GET /functions/v1/api-gateway/expenses",
    lead: "Authenticate with a scoped Bearer API key to retrieve company-isolated expense JSON records cleanly.",
    targetAudience: "Developers integrating with Finzola",
    searchIntent: "Finzola API gateway expenses endpoint example",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Method", value: "GET" },
      { label: "Path", value: "/functions/v1/api-gateway/expenses" },
      { label: "Response", value: "200 OK JSON Array" },
    ],
    overviewParagraphs: [
      "Finzola's example API example demonstrates how straightforward querying approved expenses is when authenticated with a scoped Bearer key.",
    ],
    capabilitiesTitle: "Endpoint Highlights",
    capabilities: [
      "Standard HTTP Bearer authorization header.",
      "Returns JSON array of expense records scoped to authorized companies.",
      "Ideal for syncing approved expenses into accounting ledgers or BI tables.",
    ],
    controlsParagraphs: [
      "Full API endpoint schemas and query documentation are provided on request.",
    ],
    code: {
      label: "Verified Gateway Example (PDF p. 12)",
      snippet: `# Read approved expenses from Finzola\nGET /functions/v1/api-gateway/expenses\nAuthorization: Bearer <your-api-key>\n\n# 200 OK, only the companies this key is allowed to see\n[ { "invoice_number": "...", "status": "approved", ... } ]`,
    },
    walkthroughSteps: [
      { step: "Provision Key", detail: "Include 'expenses' scope and target companies." },
      { step: "Send GET Request", detail: "Pass Authorization: Bearer <your-api-key>." },
      { step: "Parse JSON", detail: "Ingest invoice_number, status, and amounts." },
      { step: "Request Full Docs", detail: "Use /contact/api-documentation-request for full schema." },
    ],
    faqs: [
      {
        question: "Where can my team request complete endpoint parameter specs?",
        answer: "Request full API documentation via your Super Admin or our API Documentation Request page.",
      },
    ],
    relatedSlugs: ["/integrations/data-platform-api", "/contact/api-documentation-request"],
    visualKind: "api",
  },
  {
    slug: "/integrations/approvals-and-finance-api-scopes",
    title: "Approvals & Finance API Scopes",
    eyebrow: "API Scopes",
    h1: "Pull Approval History & Finance Settlement Data Into External Systems",
    lead: "Use the 'approvals' and 'finance' Data Platform API scopes to keep accounting books and audit warehouses synchronized.",
    targetAudience: "ERP integrators and accounting automation teams",
    searchIntent: "Approvals and finance API scopes in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Scopes", value: "approvals, finance" },
      { label: "Use Case", value: "Accounting & Audit Sync" },
      { label: "Security", value: "Hashed Bearer Key" },
    ],
    overviewParagraphs: [
      "Separating 'approvals' and 'finance' scopes lets external platforms read decision trails or settled payment/TDS records without granting unnecessary access to user or log feeds.",
    ],
    capabilitiesTitle: "Scope Use Cases",
    capabilities: [
      "Read approval decision histories for compliance warehousing.",
      "Read finance queue settlement references and payment status.",
      "Combine with 'expenses' and 'vendors' for full accounting sync.",
    ],
    controlsParagraphs: [
      "Both scopes enforce per-company boundaries tied to the API key.",
    ],
    walkthroughSteps: [
      { step: "Select Scopes", detail: "Enable approvals and/or finance on key." },
      { step: "Bind Entities", detail: "Choose companies to sync." },
      { step: "Schedule ETL Pull", detail: "Sync approved & paid records into accounting." },
      { step: "Monitor Access", detail: "Review usage and revoke anytime." },
    ],
    faqs: [
      {
        question: "Can an API key access finance data without accessing logs?",
        answer: "Yes. Every scope (expenses, approvals, finance, vendors, users, organizations, logs) is independently selectable.",
      },
    ],
    relatedSlugs: ["/integrations/scoped-api-keys", "/integrations/connecting-accounting-systems"],
    visualKind: "api",
  },
  {
    slug: "/integrations/vendors-users-organizations-and-logs-api-scopes",
    title: "Vendors, Users, Organizations & Logs API Scopes",
    eyebrow: "Governance & Directory Scopes",
    h1: "Extend BI, Governance & Security Monitoring With Four Directory Scopes",
    lead: "Sync supplier masters, user rosters, entity metadata, and activity logs cleanly into enterprise governance tools.",
    targetAudience: "Security teams, IT admins, and BI engineers",
    searchIntent: "Vendors, users, organizations, logs API scopes in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Scopes", value: "vendors, users, orgs, logs" },
      { label: "Target", value: "BI & Security Tools" },
      { label: "Access", value: "Read-Only API" },
    ],
    overviewParagraphs: [
      "Enterprise finance governance goes beyond invoice rows. Pairing vendors, users, organizations, and logs scopes lets central IT and BI teams correlate spend with entities and audit events.",
    ],
    capabilitiesTitle: "Scope Breakdown",
    capabilities: [
      "vendors: Supplier records, tax IDs, and banking metadata.",
      "users & organizations: Entity directory and user role structure.",
      "logs: Platform login and significant action audit trail.",
    ],
    controlsParagraphs: [
      "Issued solely by Super Admins with strict company selection.",
    ],
    walkthroughSteps: [
      { step: "Choose Governance Scopes", detail: "Pick vendors, users, organizations, or logs." },
      { step: "Authorize Companies", detail: "Bind target entities to the key." },
      { step: "Ingest Into Warehouse", detail: "Join spend with entity & vendor dimensions." },
      { step: "Audit Activity", detail: "Feed logs into compliance monitoring." },
    ],
    faqs: [
      {
        question: "Who creates Data Platform API keys?",
        answer: "Super Admins create and manage API keys across companies.",
      },
    ],
    relatedSlugs: ["/integrations/scoped-api-keys", "/platform/company-and-platform-activity-logs"],
    visualKind: "api",
  },
  {
    slug: "/integrations/connecting-bi-tools-and-data-warehouses",
    title: "Connecting BI Tools & Data Warehouses",
    eyebrow: "Analytics Pipeline",
    h1: "Feed Clean Finzola Spend Data Into Your BI Tools & Data Warehouse",
    lead: "Issue a dedicated hashed API key for your analytics stack to analyze multi-company spend alongside revenue and budgets.",
    targetAudience: "BI analysts and data engineers",
    searchIntent: "Connect BI tool or data warehouse to Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Recommended", value: "Dedicated Key Per Tool" },
      { label: "Scopes", value: "expenses, vendors, orgs" },
      { label: "Format", value: "JSON via Gateway" },
    ],
    overviewParagraphs: [
      "Rather than exporting spreadsheets manually every week into BI dashboards, data teams configure a dedicated Data Platform API key for automated pulls.",
    ],
    capabilitiesTitle: "BI Pipeline Highlights",
    capabilities: [
      "Dedicated API key isolated strictly to your BI connector.",
      "Select-all companies option for group-level consolidated dashboards.",
      "Pair with scheduled Excel reports for executive email summaries.",
    ],
    controlsParagraphs: [
      "Read-only scoped access protects operational workflows from unintended modification.",
    ],
    walkthroughSteps: [
      { step: "Issue BI Key", detail: "Create dedicated key for warehouse/BI." },
      { step: "Enable Scopes", detail: "Pick expenses, vendors, organizations." },
      { step: "Pull Gateway", detail: "Schedule periodic ingestion jobs." },
      { step: "Build Dashboards", detail: "Blend spend with company budgets." },
    ],
    faqs: [
      {
        question: "Should we share one API key across both our BI tool and accounting system?",
        answer: "No. Finzola recommends creating a separate API key for each outside platform so scopes and revocation stay independent.",
      },
    ],
    relatedSlugs: ["/integrations/data-platform-api", "/integrations/connecting-accounting-systems"],
    visualKind: "api",
  },
  {
    slug: "/integrations/connecting-accounting-systems",
    title: "Connecting Accounting Systems",
    eyebrow: "Bookkeeping Sync",
    h1: "Sync Approved Expenses, Vendors & Payments to Your Accounting Ledger",
    lead: "Combine Finzola's Data Platform API, External Expense Webhooks, and Finance Excel exports to keep accounting ledgers synchronized.",
    targetAudience: "Accounting teams and ERP integrators",
    searchIntent: "Connect Finzola to external accounting software",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Outbound", value: "Data Platform API" },
      { label: "Inbound", value: "External Webhook" },
      { label: "File Fallback", value: "Finance Excel + TDS" },
    ],
    overviewParagraphs: [
      "Finzola supports multiple clean ways to feed accounting ledgers: live Data Platform API reads for automated syncs, or formatted Finance Excel exports with dedicated TDS sheets.",
    ],
    capabilitiesTitle: "Accounting Integration Options",
    capabilities: [
      "Read approved and paid expenses plus vendor masters via Data Platform API.",
      "Use Finance Excel exports or scheduled email packs for bookkeepers.",
      "Ingest external operational expenses into Finzola via webhook.",
    ],
    controlsParagraphs: [
      "Carries GST details, TDS sections, and payment references cleanly from invoice entry through export.",
    ],
    walkthroughSteps: [
      { step: "Choose Sync Mode", detail: "Automated API sync or scheduled Excel pack." },
      { step: "Provision Scoped Key", detail: "Select expenses, finance, and vendors." },
      { step: "Map Tax & Vendors", detail: "Align GSTIN/TRN and TDS section codes." },
      { step: "Reconcile Monthly", detail: "Verify zero drift against bank statements." },
    ],
    faqs: [
      {
        question: "Can accounting teams who never log into Finzola still receive financial data?",
        answer: "Yes. Excel exports, scheduled reports, email digests, and API integrations serve teams inside and outside Finzola.",
      },
    ],
    relatedSlugs: ["/insights/finance-excel-export", "/integrations/data-platform-api", "/integrations/external-expense-webhook"],
    visualKind: "api",
  },
  {
    slug: "/integrations/external-expense-webhook",
    title: "External Expense Webhook",
    eyebrow: "Inbound Connectivity",
    h1: "Bring Expenses Into Finzola From External Systems via Webhook",
    lead: "Generate a per-company webhook URL and key in /external-data to ingest expenses automatically, review synced rows separately, and revoke anytime.",
    targetAudience: "Org Admins and developers",
    searchIntent: "How Finzola external expense webhook works",
    sourceRef: "Finzola Product Overview PDF p. 12; finzola.com /external-data",
    keyFacts: [
      { label: "Route", value: "/external-data" },
      { label: "Credentials", value: "Company URL & Key" },
      { label: "Isolation", value: "Listed Separately" },
    ],
    overviewParagraphs: [
      "While Makers upload most bills directly, some organizations originate expense records in external procurement, travel, or storefront tools. Finzola lets each company generate an inbound webhook URL and key.",
    ],
    capabilitiesTitle: "Webhook Architecture",
    capabilities: [
      "Each company generates its own webhook URL and authentication key.",
      "Synced external expenses appear in a dedicated separate list.",
      "Webhook connection can be revoked immediately anytime.",
    ],
    controlsParagraphs: [
      "Keeping synced expenses separated gives teams clean visibility into externally originated entries.",
    ],
    walkthroughSteps: [
      { step: "Open /external-data", detail: "Access webhook settings as Org Admin." },
      { step: "Generate URL & Key", detail: "Provision company webhook endpoint." },
      { step: "Push From External App", detail: "Send authorized expense payloads." },
      { step: "Inspect Synced List", detail: "Review incoming entries separately." },
    ],
    faqs: [
      {
        question: "Are external webhook URLs shared across all companies?",
        answer: "No. Each company generates its own dedicated webhook URL and key.",
      },
    ],
    relatedSlugs: ["/platform/external-data-and-webhooks", "/integrations/generating-per-company-webhook-url-and-key", "/integrations/reviewing-synced-external-expenses-separately"],
    visualKind: "api",
  },
  {
    slug: "/integrations/generating-per-company-webhook-url-and-key",
    title: "Generating Per-Company Webhook URL & Key",
    eyebrow: "Inbound Setup",
    h1: "Provision Isolated Webhook Endpoints Per Company",
    lead: "Generate a dedicated endpoint URL and secret key inside each entity's External Data workspace without affecting sibling companies.",
    targetAudience: "Org Admins and integration engineers",
    searchIntent: "Generate webhook URL and key in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Scope", value: "Per Company" },
      { label: "Managed By", value: "Org Admin" },
      { label: "Revocation", value: "Anytime" },
    ],
    overviewParagraphs: [
      "Per-company webhook setup ensures external travel or ERP systems pushing into Company A can never accidentally create expenses inside Company B.",
    ],
    capabilitiesTitle: "Provisioning Benefits",
    capabilities: [
      "Self-contained per-company URL and authentication key.",
      "No cross-company credential overlap.",
      "Revocable immediately from /external-data.",
    ],
    controlsParagraphs: [
      "Only Org Admins hold permission to generate or revoke a company's webhook credentials.",
    ],
    walkthroughSteps: [
      { step: "Select Company", detail: "Switch to target entity in Finzola." },
      { step: "Navigate /external-data", detail: "Open External Data settings." },
      { step: "Create Webhook", detail: "Generate URL and secret key." },
      { step: "Configure Sender", detail: "Save credentials in sending application." },
    ],
    faqs: [
      {
        question: "Who can generate a company's external expense webhook?",
        answer: "Org Admins inside that company manage webhook URL/key generation and revocation.",
      },
    ],
    relatedSlugs: ["/integrations/external-expense-webhook", "/integrations/revoking-webhook-connections-anytime"],
    visualKind: "api",
  },
  {
    slug: "/integrations/reviewing-synced-external-expenses-separately",
    title: "Reviewing Synced External Expenses Separately",
    eyebrow: "Inbound Hygiene",
    h1: "Inspect Webhook-Synced Expenses in a Dedicated List",
    lead: "Keep externally ingested expenses separated cleanly from manual Maker invoice uploads for easy audit verification.",
    targetAudience: "Org Admins and Finance",
    searchIntent: "How Finzola displays webhook synced expenses",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Display", value: "Separate List" },
      { label: "Source", value: "External Webhook" },
      { label: "Audit", value: "Clear Provenance" },
    ],
    overviewParagraphs: [
      "Mixing automated webhook payloads silently into manual invoice queues makes troubleshooting external connectors harder. Finzola lists synced expenses separately.",
    ],
    capabilitiesTitle: "Separate Listing Benefits",
    capabilities: [
      "Instant provenance clarity between uploaded invoices and webhook syncs.",
      "Simpler troubleshooting if an external system sends malformed data.",
      "Cleaner reconciliation across connected platforms.",
    ],
    controlsParagraphs: [
      "Company isolation and audit history protect inbound synced entries.",
    ],
    walkthroughSteps: [
      { step: "Send Test Payload", detail: "Trigger inbound webhook from source app." },
      { step: "Open Synced List", detail: "Check dedicated synced view in /external-data." },
      { step: "Verify Accuracy", detail: "Confirm vendor, amounts, and metadata." },
      { step: "Revoke if Needed", detail: "Disable source anytime if anomalies appear." },
    ],
    faqs: [
      {
        question: "Why does Finzola list synced expenses separately?",
        answer: "Listing synced expenses separately preserves clear provenance and simplifies auditing inbound integrations.",
      },
    ],
    relatedSlugs: ["/integrations/external-expense-webhook", "/integrations/revoking-webhook-connections-anytime"],
    visualKind: "api",
  },
  {
    slug: "/integrations/revoking-webhook-connections-anytime",
    title: "Revoking Webhook Connections Anytime",
    eyebrow: "Kill Switch",
    h1: "Disable External Expense Webhooks Instantly When Systems Change",
    lead: "Revoke an entity's webhook connection at any time to stop inbound payloads immediately without touching other workflows.",
    targetAudience: "Org Admins and security teams",
    searchIntent: "Revoke external expense webhook in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 12",
    keyFacts: [
      { label: "Action", value: "Instant Revoke" },
      { label: "Impact", value: "Blocks Future Syncs" },
      { label: "History", value: "Existing Data Kept" },
    ],
    overviewParagraphs: [
      "When retiring an external app or rotating compromised webhook keys, instant revocation guarantees unauthorized systems cannot push new entries.",
    ],
    capabilitiesTitle: "Revocation Guarantees",
    capabilities: [
      "Takes effect immediately on click.",
      "Preserves previously synced historical records cleanly.",
      "Allows regenerating fresh webhook credentials when ready.",
    ],
    controlsParagraphs: [
      "Combined with API key revocation, both inbound and outbound integration paths have immediate off-switches.",
    ],
    walkthroughSteps: [
      { step: "Open /external-data", detail: "Locate active webhook connection." },
      { step: "Click Revoke", detail: "Terminate connection immediately." },
      { step: "Confirm Halt", detail: "Verify inbound requests fail cleanly." },
      { step: "Re-Issue if Rotating", detail: "Generate fresh URL and key." },
    ],
    faqs: [
      {
        question: "Does revoking a webhook delete previously synced expenses?",
        answer: "No. Existing synced expenses remain recorded while future inbound payloads are blocked.",
      },
    ],
    relatedSlugs: ["/integrations/external-expense-webhook", "/integrations/api-key-hashing-one-time-display-and-instant-revocation"],
    visualKind: "security",
  },
  {
    slug: "/integrations/super-admin-onboarding",
    title: "Super Admin Onboarding",
    eyebrow: "Route: /super-admin/organizations",
    h1: "Approve Registration Requests or Provision Companies Directly",
    lead: "Review incoming /register-organization requests (emailing applicants on approval or rejection) or create new companies directly with country, currency, and fund limits.",
    targetAudience: "Super Admins",
    searchIntent: "How Super Admins onboard companies in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/*",
    keyFacts: [
      { label: "Routes", value: "/organizations & /organization-requests" },
      { label: "Methods", value: "Approve Request or Create" },
      { label: "Config", value: "Country, Currency, Limits" },
    ],
    overviewParagraphs: [
      "Super Admins hold two clean ways to add entities to Finzola: approving public registration requests from /register-organization or setup companies directly from the console.",
    ],
    capabilitiesTitle: "Onboarding Controls",
    capabilities: [
      "Review pending organization registration requests in /super-admin/organization-requests.",
      "Approve or reject requests with automatic applicant email notification.",
      "Create companies directly with country, base currency, and fund pool limits.",
    ],
    controlsParagraphs: [
      "Newly created companies automatically inherit global default petty cash and invoice age rules unless overridden.",
    ],
    walkthroughSteps: [
      { step: "Open Requests", detail: "Inspect incoming organization registration." },
      { step: "Verify Details", detail: "Check country, currency, and admin email." },
      { step: "Approve or Create", detail: "Activate entity and set initial fund limits." },
      { step: "Applicant Notified", detail: "Automatic email confirms activation." },
    ],
    faqs: [
      {
        question: "Can a Super Admin create a new subsidiary without using the public /register-organization form?",
        answer: "Yes. Companies can be created directly in the Super Admin console with country, currency, and fund limits.",
      },
    ],
    relatedSlugs: ["/about-us/organization-onboarding-overview", "/register-organization", "/integrations/global-defaults-petty-cash-and-max-invoice-age"],
    visualKind: "workspace",
  },
  {
    slug: "/integrations/global-defaults-petty-cash-and-max-invoice-age",
    title: "Global Defaults (Petty Cash & Max Invoice Age)",
    eyebrow: "Route: /super-admin/settings",
    h1: "Enforce Platform-Wide Petty Cash Defaults & Max Invoice Age",
    lead: "Set the default petty cash limit for newly onboarded companies and enforce a global maximum invoice age across the entire platform.",
    targetAudience: "Super Admins",
    searchIntent: "Global default settings in Finzola Super Admin",
    sourceRef: "Finzola Product Overview PDF p. 11",
    keyFacts: [
      { label: "Route", value: "/super-admin/settings" },
      { label: "Default 1", value: "New Co. Petty Cash Limit" },
      { label: "Default 2", value: "Max Invoice Age" },
    ],
    overviewParagraphs: [
      "Global defaults eliminate repetitive setup across multi-entity groups while ensuring stale invoices are blocked consistently everywhere.",
    ],
    capabilitiesTitle: "Global Controls",
    capabilities: [
      "Default monthly petty cash limit applied automatically to new companies.",
      "Platform-wide maximum invoice age enforced at expense entry.",
      "Managed centrally without touching individual company settings.",
    ],
    controlsParagraphs: [
      "Pairs with per-company Org Admin approval toggles to deliver standardized enterprise governance.",
    ],
    walkthroughSteps: [
      { step: "Open /super-admin/settings", detail: "Inspect current global defaults." },
      { step: "Set Default Petty Limit", detail: "Define baseline monthly pool for new entities." },
      { step: "Set Max Invoice Age", detail: "Define maximum accepted days since invoice date." },
      { step: "Save", detail: "Applies immediately across platform." },
    ],
    faqs: [
      {
        question: "Does the maximum invoice age apply to only one company or platform-wide?",
        answer: "Maximum invoice age allowed is configured in Global Defaults and applied platform-wide.",
      },
    ],
    relatedSlugs: ["/capture/invoice-age-limits", "/payments/petty-cash-monthly-pool", "/platform/super-admin-console"],
    visualKind: "workspace",
  },
  {
    slug: "/integrations/super-admin-email-templates-editor",
    title: "Super Admin Email Templates Editor",
    eyebrow: "Communication Control",
    h1: "Edit System Email Subjects & HTML With Listed Template Variables",
    lead: "Tailor welcome, approval, rejection, and payment confirmation emails across Finzola directly from the Super Admin console.",
    targetAudience: "Super Admins",
    searchIntent: "Edit system email templates in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11",
    keyFacts: [
      { label: "Editable", value: "Subject & HTML" },
      { label: "Helper", value: "Listed Variables" },
      { label: "Access", value: "Super Admin Only" },
    ],
    overviewParagraphs: [
      "Every organization prefers clear, branded communication. Finzola's Super Admin template editor lets administrators customize system email subjects and HTML without code deployments.",
    ],
    capabilitiesTitle: "Editor Features",
    capabilities: [
      "Edit subject line and HTML markup per system email.",
      "Lists exact available variables for each specific template.",
      "Dispatches through the console-configured email provider / SMTP.",
    ],
    controlsParagraphs: [
      "Ensures consistent formatting across digests, OTP resets, and onboarding confirmations.",
    ],
    walkthroughSteps: [
      { step: "Pick Template", detail: "Choose system email inside Super Admin console." },
      { step: "Check Variables", detail: "Review available variables shown for that template." },
      { step: "Customize HTML", detail: "Update subject and layout cleanly." },
      { step: "Save", detail: "Live system emails use updated template immediately." },
    ],
    faqs: [
      {
        question: "Can Org Admins edit global HTML email templates?",
        answer: "No. System email templates are edited centrally in the Super Admin console.",
      },
    ],
    relatedSlugs: ["/notifications/editable-system-email-templates", "/integrations/smtp-and-cloud-storage"],
    visualKind: "digest",
  },
  {
    slug: "/integrations/smtp-and-cloud-storage",
    title: "SMTP & Cloud Storage",
    eyebrow: "Route: /super-admin/integrations",
    h1: "Configure Your Email Provider (Including SMTP) & Cloud Storage",
    lead: "Connect custom SMTP delivery and managed cloud file storage directly from the Super Admin integrations console.",
    targetAudience: "Super Admins and infrastructure teams",
    searchIntent: "Configure SMTP and cloud storage in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/integrations",
    keyFacts: [
      { label: "Route", value: "/super-admin/integrations" },
      { label: "Email", value: "Provider / SMTP" },
      { label: "Files", value: "Cloud Storage" },
    ],
    overviewParagraphs: [
      "Invoices, vendor agreements, payment proof receipts, and scheduled reports rely on dependable storage and email delivery. Super Admins configure both centrally in /super-admin/integrations.",
    ],
    capabilitiesTitle: "Infrastructure Controls",
    capabilities: [
      "Configure email service provider including custom corporate SMTP.",
      "Configure cloud file storage backend for invoices, proofs, and agreements.",
      "Powers email digests, OTP resets, and scheduled report delivery.",
    ],
    controlsParagraphs: [
      "Credentials stay protected inside Super Admin infrastructure settings, never exposed to regular users.",
    ],
    walkthroughSteps: [
      { step: "Open Integrations", detail: "Navigate to /super-admin/integrations." },
      { step: "Configure Email / SMTP", detail: "Connect verified sending provider." },
      { step: "Configure File Storage", detail: "Link cloud storage for invoices & proofs." },
      { step: "Verify Delivery", detail: "Test onboarding and scheduled report emails." },
    ],
    faqs: [
      {
        question: "Can we use our own corporate SMTP server for Finzola emails?",
        answer: "Yes. The Super Admin console lets you configure the email service provider, including SMTP.",
      },
    ],
    relatedSlugs: ["/platform/super-admin-console", "/integrations/super-admin-email-templates-editor", "/trust-and-security/managed-cloud-hosting"],
    visualKind: "api",
  },
  {
    slug: "/integrations/reaching-stakeholders-who-never-log-in",
    title: "Reaching Stakeholders Who Never Log In",
    eyebrow: "Extended Connectivity",
    h1: "Deliver Expense Data to Finance Teams, Auditors & Vendors Without Logins",
    lead: "Pair Excel exports, scheduled email reports, and vendor payment confirmations so external stakeholders receive everything they need.",
    targetAudience: "Finance, external CAs, auditors, and vendors",
    searchIntent: "Share Finzola reports with external auditors and vendors",
    sourceRef: "Finzola Product Overview PDF pp. 9-10, 12",
    keyFacts: [
      { label: "Channel 1", value: "Excel Exports" },
      { label: "Channel 2", value: "Scheduled Reports" },
      { label: "Channel 3", value: "Email Digests & Proof" },
    ],
    overviewParagraphs: [
      "Not everyone touching an expense needs an interactive workspace login. External auditors, tax consultants, board advisors, and suppliers often prefer clean inbox packs.",
    ],
    capabilitiesTitle: "Non-Login Channels",
    capabilities: [
      "Download role-formatted Excel exports with printed date ranges & TDS sheet.",
      "Schedule recurring reports straight to auditor or leadership emails.",
      "Forward payment confirmation emails with invoice and proof links to vendors.",
    ],
    controlsParagraphs: [
      "Keeps workspace user counts tight while giving external partners full audit transparency.",
    ],
    walkthroughSteps: [
      { step: "Pick Channel", detail: "Choose Excel download, scheduled report, or proof email." },
      { step: "Select Recipients", detail: "Add auditor, CA, or vendor email." },
      { step: "Deliver Cleanly", detail: "Send formatted packs without setup logins." },
      { step: "Preserve Controls", detail: "Internal workspace permissions stay locked down." },
    ],
    faqs: [
      {
        question: "Do external auditors need Finzola user seats to inspect monthly reports?",
        answer: "No. Scheduled reports and Excel exports allow data to reach finance teams, auditors, and vendors who never log in.",
      },
    ],
    relatedSlugs: ["/insights/scheduled-email-reports", "/payments/payment-proof-emails-for-vendors", "/insights/role-formatted-excel-exports"],
    visualKind: "digest",
  },
  {
    slug: "/integrations/super-admin-platform-reports-and-directory",
    title: "Super Admin Platform Reports & Directory",
    eyebrow: "Route: /super-admin/reports",
    h1: "Platform-Wide Reports, Scheduled Packs & Cross-Company Exports",
    lead: "Combine cross-company vendor directories, consolidated platform reports, and full-company Excel workbooks in one Super Admin suite.",
    targetAudience: "Super Admins and group finance",
    searchIntent: "Super Admin platform reporting in Finzola",
    sourceRef: "Finzola Product Overview PDF p. 11; finzola.com /super-admin/reports",
    keyFacts: [
      { label: "Routes", value: "/resources/reports & /scheduled-reports" },
      { label: "Includes", value: "Vendors, Trends, Full Excel" },
      { label: "Role", value: "Super Admin" },
    ],
    overviewParagraphs: [
      "Group finance teams running five or ten entities need consolidated reporting alongside entity-specific exports. Finzola's Super Admin reporting section delivers both.",
    ],
    capabilitiesTitle: "Platform Reporting Features",
    capabilities: [
      "Cross-company vendor directory inspection.",
      "Platform-wide monthly trends, category spend, and status summaries.",
      "Scheduled platform reports and whole-company Excel exports.",
    ],
    controlsParagraphs: [
      "Restricted strictly to Super Admins inside /super-admin/*.",
    ],
    walkthroughSteps: [
      { step: "Open /super-admin/reports", detail: "Select reporting view or entity." },
      { step: "Inspect Trends", detail: "Review monthly and company-level spend." },
      { step: "Download or Schedule", detail: "Export whole-company Excel or automate emails." },
      { step: "Verify Audit Logs", detail: "Confirm all actions logged in /super-admin/logs." },
    ],
    faqs: [
      {
        question: "Can Super Admins schedule reports just like Org Admins?",
        answer: "Yes. Super Admins have dedicated scheduled reports and whole-company export controls.",
      },
    ],
    relatedSlugs: ["/insights/whole-company-super-exports", "/insights/cross-company-platform-analytics", "/platform/super-admin-console"],
    visualKind: "calendar",
  },
];

export const INTEGRATIONS_PAGES: PageRecord[] = TOPICS.map((t) =>
  createPage("integrations", t)
);

