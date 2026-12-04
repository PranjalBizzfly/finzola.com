// Salesforge lead forms: one entry per form whose leads are sent to Salesforge.
// Adding a form = add one entry here, then call sendLeadToSalesforge("<id>", ...) from its
// API route and pass salesforgeTracking() in the JSON it posts.
//
// Not sent: none skipped. The site has no newsletter, pop-up, landing-page or third-party
// embedded forms. Passwords on the registration form are never sent (they stay in the browser).

export interface SalesforgeForm {
  name: string;
  /** our lead key -> their form field name */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** their field names passed through as extra keys */
  extras?: string[];
  product?: { fixed: string } | { field: string; options: string[] } | { fromPage: true };
  /** left out = default listener */
  route?: string;
}

export const SALESFORGE_FORMS: Record<string, SalesforgeForm> = {
  "contact-inquiry": {
    name: "Contact inquiry",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["companies"],
    product: {
      field: "topic",
      options: [
        "Organization Onboarding",
        "Full API Documentation Request",
        "Multi-Company India & UAE Setup",
        "External Webhook Integration",
      ],
    },
  },
  "organization-registration": {
    name: "Register organization (2 steps)",
    fields: { name: "adminName", phone: "phone", email: "adminEmail" },
    extras: ["orgName", "country", "currency"],
    product: { fixed: "Organization Onboarding" },
  },
};
