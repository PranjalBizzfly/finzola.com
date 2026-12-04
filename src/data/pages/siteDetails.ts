// Page-specific copy. Pages without an entry use the shared section wording.
export interface PageDetail {
  overview: string[];
  points: string[];
  faqs: [question: string, answer: string][];
}

export const PAGE_DETAILS: Record<string, PageDetail> = {
  "/products-and-solutions/products": {
    overview: [
      "Finzola Expense Manager is built for organizations that run more than one company. Staff submit expenses with the invoice attached, approvers review them, finance pays them with proof, and every step is recorded.",
      "One login covers every company a person belongs to, while each company's vendors, limits, fund pools and records stay separate.",
    ],
    points: [
      "Capture: upload an invoice and AI reads vendor, invoice number, date, tax and line items for you to verify.",
      "Control: personal spend limits, approval routing, duplicate checks and a block on self-approval.",
      "Payments: Petty Cash and Vendor Payments pools, with transaction reference and proof recorded.",
      "Reporting: role-based dashboards, Payment Calendar, Excel exports and scheduled email reports.",
    ],
    faqs: [
      ["Which countries is the product designed around?", "India, including GST and TDS, and the UAE, including VAT and TRN."],
      ["Which roles does it support?", "Five enforced roles, including Org Admin, Maker, Approver, Finance and Super Admin."],
    ],
  },
  "/products-and-solutions/services": {
    overview: [
      "Setting up expense control is mostly a matter of getting companies, people and rules right at the start. This page outlines the areas where an organization typically needs help.",
      "The exact scope of any service, and any charge for it, is confirmed with you before work begins.",
    ],
    points: [
      "Onboarding: registering the organization and creating each company.",
      "Configuration: assigning roles, spend limits, fund pools and approval rules.",
      "Integration: planning use of the Data Platform API, webhooks, SMTP and cloud storage.",
      "Support: answering questions as your team starts submitting and approving expenses.",
    ],
    faqs: [
      ["How do I start?", "Register your organization, or send an enquiry through the contact page."],
      ["What should we prepare?", "A list of companies, users and their roles, spend limits and vendor details."],
    ],
  },
  "/products-and-solutions/solutions": {
    overview: [
      "Expense problems usually come from information living in several places: invoices in chat, approvals in email and payments in a spreadsheet. Finzola keeps them on one record.",
      "Each solution below uses the same workflow of submit, approve, pay and report.",
    ],
    points: [
      "Several companies: switch workspaces from one login without mixing records.",
      "Petty cash: track a monthly pool and raise top-up requests when it runs low.",
      "Tax records: capture TDS sections and challans in India, and VAT and TRN details in the UAE.",
      "Audit readiness: keep the invoice, approval history and payment proof together.",
    ],
    faqs: [
      ["Can one person have different roles in different companies?", "Yes. Roles are assigned separately for each company."],
      ["Does it stop duplicate invoices?", "Duplicate invoice checks run before an expense is created."],
    ],
  },
  "/products-and-solutions/industries": {
    overview: [
      "Finzola is not tied to a single industry. It suits businesses where several people spend money and someone else must approve and pay it.",
      "The examples below show how the same controls apply to different ways of working.",
    ],
    points: [
      "Holding groups: separate books for each entity, with one login for shared staff.",
      "Agencies and professional services: record professional fees with the relevant TDS section.",
      "Contractor and project businesses: handle contractor invoices and Section 194C deductions.",
      "India and UAE operators: manage GST and VAT invoices and vendors side by side.",
    ],
    faqs: [
      ["Is a single company supported?", "Yes, although the product is designed with multi-company groups in mind."],
      ["Where can I see worked scenarios?", "The Use Cases section describes how different teams run spend in Finzola."],
    ],
  },
  "/resources": {
    overview: [
      "The resource library gathers the material that helps you understand and use Finzola, from first registration to tax record keeping.",
      "Start with the guides if you are setting up, or the glossary if a term is unfamiliar.",
    ],
    points: [
      "Guides: practical steps for registration, invoice submission, TDS challans and the Payment Calendar.",
      "Calculators: TDS, GST, UAE VAT, petty cash and vendor pool tools.",
      "Glossary: plain definitions of GSTIN, PAN, TAN, TRN, IBAN and related terms.",
      "FAQs: answers about onboarding, roles and daily use.",
    ],
    faqs: [
      ["Are the calculators advice?", "No. They give estimates; confirm tax treatment with a qualified adviser."],
      ["Where do new users begin?", "With the guide on registering an organization."],
    ],
  },
  "/support": {
    overview: [
      "Most questions can be answered from the guides and FAQs. If yours cannot, contact the team with enough detail to reproduce the problem.",
      "Never include passwords, one-time codes or full bank credentials in a support message.",
    ],
    points: [
      "Help centre: self-service help for common tasks.",
      "FAQs: short answers on accounts, roles and expenses.",
      "Contact support: send a request with your company, role and what happened.",
      "Guides: step-by-step instructions for the main workflows.",
    ],
    faqs: [
      ["Why can't I see a screen a colleague can?", "Screens depend on your role in the selected company. Check the workspace switcher first."],
      ["Who changes my role or limit?", "Your organization's administrator."],
    ],
  },
  "/support/help-centre": {
    overview: [
      "This page points you to help for the tasks people perform most often in Finzola.",
      "Check that you are in the correct company workspace before troubleshooting, because screens and permissions change with it.",
    ],
    points: [
      "Registering: submit your organization details and set up companies and users.",
      "Submitting: upload a PDF, JPG or PNG invoice, check the extracted details and choose an approver.",
      "Approving and paying: approve or reject with a reason, then record the payment reference and proof.",
      "Reporting: use dashboards, the Payment Calendar and Excel exports.",
    ],
    faqs: [
      ["My expense was rejected. What now?", "Read the written reason, correct the entry and resubmit."],
      ["Why was my expense approved automatically?", "It fell within your spend limit and the available fund balance."],
    ],
  },
  "/support/support-faq": {
    overview: [
      "These are the questions that usually come up in the first weeks of use.",
      "For product-wide questions, see the main FAQ section as well.",
    ],
    points: [
      "Sign-in: one account covers every company you have been added to.",
      "Roles: permissions are set per company and enforced on the server.",
      "Submission: invoice age limits can block bills that are too old.",
      "Billing: plan and billing questions are handled through the contact page.",
    ],
    faqs: [
      ["Can I approve my own expense?", "No. Self-approval is prevented."],
      ["Does AI extraction need checking?", "Yes. Verify the extracted details before submitting."],
    ],
  },
  "/support/contact": {
    overview: [
      "A clear first message usually saves a round of follow-up questions.",
      "Use the contact page to send your request, and leave out passwords and one-time codes.",
    ],
    points: [
      "What happened: the action you took, the result you expected and the result you got.",
      "Where: your company, your role and the screen involved.",
      "When: the date and approximate time, and whether it happens every time.",
      "Evidence: screenshots with sensitive financial details hidden.",
    ],
    faqs: [
      ["What if payments are blocked?", "Say so at the start of your message, with the fund pool and amount involved."],
      ["Can you change my role for me?", "Role changes are made by your organization's administrator."],
    ],
  },
  "/contact/sales": {
    overview: [
      "Tell us how your organization is structured so a conversation about Finzola can focus on what you need.",
      "Plans and any quotation are confirmed in writing.",
    ],
    points: [
      "Companies: how many legal entities you run.",
      "People: how many will submit, approve and pay expenses.",
      "Regions: India, the UAE or both.",
      "Goals: the problem you most want solved, such as approval delays or petty cash tracking.",
    ],
    faqs: [
      ["Can we ask for a demonstration?", "Yes. Mention it in your enquiry."],
      ["Where are plans described?", "See the Onboarding & Plans page."],
    ],
  },
};
