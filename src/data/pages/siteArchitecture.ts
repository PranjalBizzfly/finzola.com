import { createPage } from "./builder";
import { PAGE_DETAILS, PageDetail } from "./siteDetails";
import { PAGE_COPY } from "./siteCopy";

type GroupKey =
  | "company"
  | "offer"
  | "resources"
  | "business"
  | "corporate"
  | "trust"
  | "help"
  | "reporting"
  | "legal"
  | "customer"
  | "partnerEco"
  | "tech"
  | "corpEco"
  | "deals";

// Each row: slug | title | summary | topics separated by ";"
const GROUPS: { key: GroupKey; heading: string; rows: string }[] = [
  {
    key: "company",
    heading: "About & Customers",
    rows: `
/about-us/our-story|Our Story|How Finzola came to focus on expense control for organizations that run more than one company.|The problem of scattered spreadsheets and chat approvals;Why multi-company operations shaped the product;India and UAE tax needs built into the workflow;Where the product is heading
/about-us/mission-and-vision|Mission & Vision|What Finzola is working towards: every expense captured, approved, paid and reported in one place.|Mission: make company spend traceable end to end;Vision: one login across every entity with each kept apart;Rules enforced by the system rather than by memory;Clarity for makers, approvers and finance alike
/about-us/values|Values|The principles that guide how Finzola is designed and how we work with customers.|Accountability at every handoff;Strict separation of company data;Plain, honest communication;Practical compliance support
/about-us/leadership|Leadership|Information about the people responsible for Finzola's direction.|Founders and directors;Areas of responsibility;Professional background;How to reach the leadership team
/about-us/team|Team|The functions that build and support Finzola.|Product and engineering;Customer onboarding and support;Finance and tax domain knowledge;Security and operations
/about-us/locations|Locations|Where to find Finzola offices and regional contacts.|Office addresses;Regional coverage for India and the UAE;Visiting arrangements;Location enquiries
/about-us/awards|Awards|Awards and recognition received by Finzola, listed only once verified.|Verified awards;Certifications and accreditations;Industry recognition;How entries are checked
/products-and-solutions/products|Products|The Finzola product: expense capture, approvals, payments, vendors, tax tracking and reporting.|Expense Manager workspace;AI invoice reading;Fund pools and approvals;Reports, exports and API
/products-and-solutions/services|Services|Help with setting up and running Finzola in your organization.|Onboarding and company setup;Configuration of roles and limits;Integration guidance;Ongoing support
/products-and-solutions/solutions|Solutions|How Finzola addresses common spend control problems.|Multi-company expense control;Petty cash tracking;TDS and VAT record keeping;Audit-ready approvals
/products-and-solutions/industries|Industries|Business types that can use Finzola to manage company spend.|Holding groups with several entities;Agencies and professional services;Contractors and project businesses;India and UAE operators
/customers|Customers|The kinds of organizations Finzola is designed for.|Multi-company groups;Finance teams;Growing businesses;Approved customer references
/customers/case-studies|Case Studies|Detailed accounts of how customers use Finzola, published only with their approval.|The starting challenge;Implementation approach;How the product was configured;Verified outcomes
/customers/testimonials|Testimonials|Customer feedback about Finzola, shown only with written permission.|Authorized quotes;Role of the person quoted;Context of use;How to share your own feedback
/customers/success-stories|Success Stories|Stories of improvements customers have made with Finzola, once approved for publication.|Process changes;Approval turnaround;Visibility of spend;Lessons for other teams`,
  },
  {
    key: "resources",
    heading: "Resources",
    rows: `
/resources|Resources|One starting point for Finzola guides, calculators, glossary and updates.|Step-by-step guides;Calculators;Financial glossary;Frequently asked questions
/resources/blog|Blog|Articles on expense control, tax record keeping and product updates.|Expense management practice;TDS, GST and VAT topics;Product updates;Tutorials
/resources/expert-perspectives|Expert Perspectives|Commentary on finance operations and spend control.|Multi-entity finance;Approval design;Cash and fund pool planning;Technology trends
/resources/reports|Reports|Research and analysis publications from Finzola.|Industry studies;Survey findings;Market analysis;Methodology notes
/resources/whitepapers|Whitepapers|Longer technical and business papers on specific topics.|Data isolation design;Server-side business rules;Multi-company control;Tax workflow design
/resources/webinars|Webinars|Online sessions and product demonstrations.|Product walkthroughs;Finance team training;Question and answer sessions;Recordings
/resources/events|Events|Conferences, workshops and other events Finzola takes part in.|Upcoming events;Workshops;Meeting the team;Past events`,
  },
  {
    key: "business",
    heading: "Partners, Vendors & Affiliates",
    rows: `
/partners|Partners|Ways to work with Finzola as a partner.|Referral partners;Implementation partners;Technology partners;How to apply
/partners/become-a-partner|Become A Partner|How to apply for a Finzola partnership.|Business details;Areas of expertise;Regions served;Review of applications
/partners/find-a-partner|Find A Partner|Locate a partner who can help with your Finzola setup.|Search by location;Search by industry;Search by service;Requesting an introduction
/vendors/become-a-vendor|Become A Vendor|How suppliers can offer goods or services to Finzola.|Business registration details;Supporting documents;Qualification review;Onboarding
/vendors/requirements|Requirements|What prospective Finzola suppliers are expected to provide.|Eligibility;Tax registration details;Bank details;Compliance documents
/vendors/policies|Policies|Standards that apply to Finzola suppliers.|Ethical conduct;Purchasing conditions;Data protection;Conflicts of interest
/affiliates|Affiliates|Information about referring organizations to Finzola.|Eligibility;Referral process;Commission terms;Permitted promotion
/affiliates/join|Join|How to apply to become a Finzola affiliate.|Contact details;Promotion channels;Audience description;Application review
/affiliates/terms|Terms|The conditions that govern affiliate participation.|Commission rules;Referral requirements;Promotion restrictions;Termination`,
  },
  {
    key: "corporate",
    heading: "Corporate",
    rows: `
/corporate/careers|Careers|Job openings and working at Finzola.|Open roles;How to apply;Working culture;Selection process
/corporate/news|News|Official Finzola announcements.|Product announcements;Partnerships;Milestones;Company updates
/corporate/media|Media|Resources for journalists and media professionals.|Press releases;Brand assets;Company description;Media enquiries
/corporate/investors|Investors|Information for investors and prospective investors.|Corporate announcements;Presentations;Financial updates;Investor enquiries
/corporate/sustainability|Sustainability|Finzola's approach to responsible and sustainable business.|Paper reduction through digital records;Responsible operations;Supplier expectations;Progress reporting
/corporate/esg|ESG|Environmental, social and governance commitments.|Environmental matters;Social responsibility;Governance practice;Disclosures
/corporate/csr|CSR|Community and social contribution activities.|Community engagement;Charitable activity;Volunteering;Partnership proposals
/corporate/governance|Governance|How decisions and oversight work at Finzola.|Oversight structure;Accountability;Decision making;Policies`,
  },
  {
    key: "trust",
    heading: "Trust Centre",
    rows: `
/trust-and-security/security|Security|How Finzola approaches the security of company data.|Database row-level company isolation;Role-based access enforced on the server;OTP-based account security;Reporting security concerns
/trust-and-security/privacy|Privacy|How personal information is approached in Finzola.|Information collected;Why it is used;Who can see it;Your privacy requests
/trust-and-security/compliance|Compliance|Compliance topics relevant to Finzola and its customers.|TDS record keeping;GST and VAT invoice data;Data protection obligations;Requesting information
/trust-and-security/certifications|Certifications|Certifications held by Finzola, listed only once verified.|Current certifications;Scope;Validity periods;Requesting evidence
/trust-and-security/responsible-disclosure|Responsible Disclosure|How to report a potential security vulnerability.|What to include;Testing boundaries;How reports are handled;Contact route`,
  },
  {
    key: "help",
    heading: "Support, Contact & Feedback",
    rows: `
/feedback|Feedback|Share suggestions and product ideas.|Feature ideas;Usability comments;Customer experience;Follow-up
/feedback/complaints|Complaints|Raise a formal complaint about the product or service.|What to include;Acknowledgement;Review;Escalation
/support|Support|Where to get help with Finzola.|Help centre;FAQs;Contacting support;Guides
/support/help-centre|Help Centre|Self-service help for common Finzola tasks.|Registering an organization;Submitting invoices;Approvals and payments;Reports
/support/support-faq|Support FAQ|Common support questions.|Accounts and sign-in;Roles and permissions;Expense submission;Billing questions
/support/contact|Contact|How to raise a support request.|Describe the issue;Include company and role;Attach screenshots without sensitive data;Escalation
/contact/sales|Sales|Ask about plans, demonstrations and quotations.|Number of companies;Number of users;Regions of operation;Demonstration requests
/contact/media|Media|Enquiry route for journalists and publishers.|Publication name;Topic;Deadline;Spokesperson requests
/contact/partners|Partners|Enquiry route for partnership proposals.|Organization details;Type of partnership;Regions;Proposal summary
/contact/locations|Locations|Location-specific contact information.|Addresses;Business hours;Regional contacts;Directions`,
  },
  {
    key: "reporting",
    heading: "Speak Up",
    rows: `
/speak-up|Speak Up|How to raise ethical or serious organizational concerns.|Ethical concerns;Workplace issues;Fraud;How concerns are handled
/speak-up/anonymous-report|Anonymous Report|Information about raising a concern without giving your name.|What anonymity means;What to include;Limits of follow-up;Protecting your identity
/speak-up/ethics|Ethics|Raise concerns about bribery, conflicts of interest or policy breaches.|Fraud;Bribery;Conflicts of interest;Policy violations
/speak-up/workplace|Workplace|Raise concerns about conduct at work.|Harassment;Discrimination;Inappropriate behaviour;Confidentiality
/speak-up/whistleblower|Whistleblower|How serious concerns are raised and what protections apply.|Reporting procedure;Confidentiality;Protection from retaliation;Applicable law`,
  },
  {
    key: "legal",
    heading: "Legal",
    rows: `
/legal|Legal|Finzola legal documents and notices in one place.|Terms of service;Privacy policy;Data isolation;Other notices
/legal/cookies|Cookies|How cookies and similar storage are used.|Essential storage;Preferences;Consent;Managing cookies in your browser
/legal/accessibility|Accessibility|Finzola's approach to accessibility and how to report problems.|Keyboard use;Readable contrast;Responsive layouts;Reporting a barrier
/legal/notices|Notices|Copyright and intellectual property notices.|Copyright;Trade marks;Third-party names;Permissions
/legal/disclaimer|Disclaimer|Limits on how information on this website should be relied on.|General information only;Calculator estimates;Third-party content;Professional advice
/legal/licenses|Licenses|Licensing information including open-source components.|Product licence;Open-source notices;Third-party software;Requests
/legal/dpa|DPA|Information about data processing terms for customers.|Roles of controller and processor;Processing scope;Safeguards;Requesting an agreement`,
  },
  {
    key: "customer",
    heading: "Customer Ecosystem",
    rows: `
/customer-ecosystem/account|Account|Planned home for registration, sign-in, profile and account security.|Registration;Sign-in;Profile;Password recovery
/customer-ecosystem/portal|Portal|Planned dashboard for products, documents, activity and notifications.|Dashboard;Documents;Activity;Notifications
/customer-ecosystem/support-desk|Support Desk|Planned ticketing area for technical issues and assistance.|Tickets;Attachments;Status;Escalations
/customer-ecosystem/community|Community|Planned space for customers to discuss and share knowledge.|Forums;Questions and answers;Groups;Knowledge sharing
/customer-ecosystem/academy|Academy|Planned courses and training for Finzola users.|Courses;Tutorials;Assessments;Progress tracking
/customer-ecosystem/billing|Billing|Planned area for subscriptions, invoices and renewals.|Subscriptions;Invoices;Payments;Renewals
/customer-ecosystem/onboarding|Onboarding|Planned guided setup for new organizations.|Setup checklist;Company configuration;Role assignment;Activation
/customer-ecosystem/feedback-board|Feedback Board|Planned board for feature requests and product ideas.|Feature requests;Suggestions;Experiences;Status of ideas`,
  },
  {
    key: "partnerEco",
    heading: "Business Ecosystem",
    rows: `
/business-ecosystem/partner-hub|Partner Hub|Planned workspace for partner onboarding and collaboration.|Applications;Profiles;Resources;Communication
/business-ecosystem/vendor-hub|Vendor Hub|Planned workspace for Finzola supplier registration and records.|Registration;Documents;Qualification;Approvals
/business-ecosystem/affiliate-hub|Affiliate Hub|Planned workspace for referral links and affiliate reporting.|Referral links;Conversion tracking;Commissions;Payouts
/business-ecosystem/resellers|Resellers|Planned workspace for resellers.|Registration;Opportunities;Pricing arrangements;Performance
/business-ecosystem/marketplace|Marketplace|Planned listing of complementary applications and services.|Applications;Services;Integrations;Extensions
/business-ecosystem/procurement|Procurement|Planned area for Finzola's own purchasing workflows.|Purchase requests;Purchase orders;Supplier selection;Approvals`,
  },
  {
    key: "tech",
    heading: "Technology Ecosystem",
    rows: `
/technology-ecosystem/developers|Developers|Starting point for building against Finzola.|Data Platform API;Scoped API keys;Webhooks;Implementation guidance
/technology-ecosystem/docs|Docs|Product and technical documentation.|User guides;Configuration;API references;Troubleshooting
/technology-ecosystem/api|API|Programmatic access to Finzola data.|Authentication with scoped keys;Expenses endpoint;External expense webhook;Data exchange
/technology-ecosystem/status|Status|Planned page for availability and incident updates.|Availability;Incidents;Maintenance;Resolution updates
/technology-ecosystem/integrations|Integrations|Information on connecting Finzola with other systems.|API access;Webhooks;SMTP;Cloud storage
/technology-ecosystem/sandbox|Sandbox|Planned isolated environment for testing integrations.|Test data;API trials;Configuration testing;No effect on production
/technology-ecosystem/labs|Labs|Planned showcase of experimental and early access features.|Prototypes;Beta features;Research;Early access
/technology-ecosystem/changelog|Changelog|Release history for Finzola.|New features;Improvements;Fixes;Release dates`,
  },
  {
    key: "corpEco",
    heading: "Corporate Ecosystem",
    rows: `
/corporate-ecosystem/careers-portal|Careers Portal|Planned portal for vacancies and candidate applications.|Vacancies;Applications;Culture;Career development
/corporate-ecosystem/trust-centre|Trust Centre|Planned central portal for security, privacy and compliance information.|Security;Privacy;Compliance;Certifications
/corporate-ecosystem/media-centre|Media Centre|Planned portal for press materials.|Press releases;Logos;Media kits;Images
/corporate-ecosystem/investor-centre|Investor Centre|Planned portal for investor materials.|Financial reports;Announcements;Presentations;Governance documents
/corporate-ecosystem/sustainability-hub|Sustainability Hub|Planned portal for sustainability activity.|Commitments;Activities;Practices;Progress`,
  },
  {
    key: "deals",
    heading: "Offers & Campaigns",
    rows: `
/deals/black-friday|Black Friday|The Finzola campaign page for Black Friday.|Subscription pricing;Eligibility;Offer dates;Terms
/deals/cyber-monday|Cyber Monday|The Finzola campaign page for Cyber Monday.|Software packages;Eligibility;Offer dates;Terms
/deals/11-11-singles-day|11.11 Singles' Day|The Finzola campaign page for 11.11.|Special packages;Eligibility;Offer dates;Terms
/deals/christmas|Christmas|The Finzola campaign page for the Christmas season.|Seasonal pricing;Eligibility;Offer dates;Terms
/deals/new-year|New Year|The Finzola campaign page for the New Year.|Business packages;Eligibility;Offer dates;Terms
/deals/boxing-day|Boxing Day|The Finzola campaign page for Boxing Day.|Subscriptions;Eligibility;Offer dates;Terms
/deals/year-end-clearance|Year End Clearance|The Finzola campaign page for the end of the year.|Special packages;Eligibility;Offer dates;Terms
/deals/easter|Easter|The Finzola campaign page for Easter.|Seasonal pricing;Eligibility;Offer dates;Terms
/deals/valentines-day|Valentine's Day|The Finzola campaign page for Valentine's Day.|Themed packages;Eligibility;Offer dates;Terms
/deals/summer-sale|Summer Sale|The Finzola campaign page for summer.|Subscriptions;Eligibility;Offer dates;Terms
/deals/back-to-business|Back To Business|The Finzola campaign page for teams restarting their year.|Operations focus;Eligibility;Offer dates;Terms
/deals/spring-sale|Spring Sale|The Finzola campaign page for spring.|Software bundles;Eligibility;Offer dates;Terms
/deals/anniversary|Anniversary|The Finzola campaign page for anniversaries.|Customer promotions;Eligibility;Offer dates;Terms
/deals/founders-day|Founders' Day|The Finzola campaign page for Founders' Day.|Company story;Eligibility;Offer dates;Terms
/deals/flash-sale|Flash Sale|The Finzola page for short-duration offers.|Limited-time pricing;Eligibility;Offer window;Terms
/deals/lifetime-deal|Lifetime Deal|The Finzola page for any lifetime access offer.|Access conditions;Limitations;Pricing;Support terms
/deals/startup-and-small-business|Startup & Small Business|The Finzola offer page for startups and small businesses.|Package fit;Eligibility;Offer dates;Terms
/deals/world-productivity-day|World Productivity Day|The Finzola campaign page for World Productivity Day.|Workflow tools;Eligibility;Offer dates;Terms
/deals/halloween|Halloween|The Finzola campaign page for Halloween.|Seasonal pricing;Eligibility;Offer dates;Terms
/deals/secret-deal|Secret Deal|The Finzola page for invitation or referral based offers.|Invitation basis;Eligibility;Access conditions;Terms`,
  },
];

// What each group can truthfully say today.
const STATUS: Record<GroupKey, string> = {
  company: "Company-specific facts such as names, addresses, awards and customer references appear here only after they are verified and approved.",
  offer: "",
  resources: "New material is listed here as it is published. The guides, calculators and glossary are available today.",
  business: "Programme conditions, including any commission or purchasing terms, are confirmed in writing before they apply.",
  corporate: "Official figures, vacancies and announcements appear here only once Finzola publishes them.",
  trust: "This page is a summary and does not claim any certification or audit that has not been published.",
  help: "Use the contact page to reach the team. Never send passwords, OTPs or bank credentials.",
  reporting: "A dedicated confidential reporting channel has not yet been published on this website. In an emergency, contact the relevant authorities.",
  legal: "This is an informational summary. Binding terms are those in the documents Finzola formally issues.",
  customer: "This is a planned part of the Finzola ecosystem and is not yet a separate live service.",
  partnerEco: "This is a planned part of the Finzola ecosystem and is not yet a separate live service.",
  tech: "Where a dedicated service is not yet live, the existing integration pages describe what is available today.",
  corpEco: "This is a planned part of the Finzola ecosystem and is not yet a separate live service.",
  deals: "There is no offer currently announced on this page. Any future offer will state its price, dates and conditions here.",
};

export const ARCHITECTURE_GROUPS = GROUPS.map((group) => ({
  heading: group.heading,
  key: group.key,
  links: group.rows
    .trim()
    .split("\n")
    .map((row) => {
      const [slug, title, summary, topics] = row.split("|");
      return { slug, title, summary, topics: topics.split(";") };
    }),
}));

const COPY = Object.fromEntries(
  PAGE_COPY.trim()
    .split("\n")
    .map((row) => {
      const [slug, overview, points, question, answer] = row.split("|");
      return [slug, { overview, points: points.split(";"), question, answer }];
    })
);

// Campaign pages differ by occasion and offer type, taken from their own row.
function dealDetail(title: string, summary: string, focus: string): PageDetail {
  const name = title.replace(/ Offer$/, "");
  return {
    overview: [
      `${summary} There is no ${name} offer announced at the moment, so no discount or price is promised.`,
      "If an offer is published, check its conditions here before you buy or register.",
    ],
    points: [
      `${focus}: any ${name} offer will say exactly what is included.`,
      "Eligibility: it will state whether new, existing or both kinds of customer qualify.",
      "Dates: it will give the start, the end and the time zone.",
      "Terms: it will set out renewal pricing, limits and cancellation conditions.",
    ],
    faqs: [
      [`Is there a ${name} discount now?`, "No offer is currently announced."],
      ["How do I ask about pricing?", "Use the Contact Sales page."],
    ],
  };
}

function detailFor(slug: string, title: string, summary: string, topics: string[]): PageDetail | undefined {
  if (PAGE_DETAILS[slug]) return PAGE_DETAILS[slug];
  if (slug.startsWith("/deals/")) return dealDetail(title, summary, topics[0]);
  const copy = COPY[slug];
  if (!copy) return undefined;
  return {
    overview: [summary, copy.overview],
    points: topics.map((topic, i) => `${topic}: ${copy.points[i]}.`),
    faqs: [
      [copy.question, copy.answer],
      [`How can I ask more about ${title.toLowerCase()}?`, "Send your question through the contact page."],
    ],
  };
}

export const ARCHITECTURE_PAGES =ARCHITECTURE_GROUPS.flatMap(({ key, heading, links }) =>
  links.map(({ slug, title, summary, topics }) => {
    const status = STATUS[key] || "Details are confirmed with each organization during onboarding.";
    const detail = detailFor(slug, title, summary, topics);
    const page = createPage("main", {
      slug,
      title,
      eyebrow: heading,
      h1: title,
      lead: summary,
      targetAudience: "Customers, prospects, partners and other visitors",
      searchIntent: `Finzola ${title}`,
      sourceRef: "Finzola website information architecture",
      keyFacts: [
        { label: "Section", value: heading },
        { label: "Product", value: "Expense Manager" },
        { label: "Regions", value: "India & UAE" },
      ],
      overviewParagraphs: [
        `${summary} It covers ${topics.map((t) => t.toLowerCase()).join(", ")}.`,
        status,
      ],
      capabilitiesTitle: `What ${title} Covers`,
      capabilities: topics,
      controlsTitle: "Accuracy & Next Steps",
      controlsParagraphs: [
        "Finzola Expense Manager helps organizations capture, approve, pay and report expenses across every company they run, with each company's data kept apart.",
        `If you need something about ${title.toLowerCase()} that is not shown here, send an enquiry through the contact page.`,
      ],
      walkthroughSteps: [
        { step: "Read the summary", detail: `Check which parts of ${title.toLowerCase()} apply to you.` },
        { step: "Gather details", detail: "Note your organization, country and the question you have." },
        { step: "Get in touch", detail: "Use the contact page so the enquiry reaches the right people." },
        { step: "Confirm in writing", detail: "Rely on terms and facts only once Finzola has confirmed them." },
      ],
      faqs: [
        { question: `What is the ${title} page for?`, answer: summary },
        { question: `Is everything about ${title.toLowerCase()} final?`, answer: status },
      ],
      relatedSlugs: [
        "/contact",
        ...links.filter((l) => l.slug !== slug).slice(0, 5).map((l) => l.slug),
      ],
    });
    if (!detail) return page;

    const [overview, capabilities, controls] = page.sections;
    return {
      ...page,
      sections: [
        { ...overview, body: detail.overview },
        { ...capabilities, bullets: detail.points },
        controls,
      ],
      faqs: detail.faqs.map(([question, answer]) => ({ question, answer })),
    };
  })
);
