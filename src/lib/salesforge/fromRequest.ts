import { after } from "next/server";
import { findCountry } from "@/lib/countries";
import { sendLeadToSalesforge, type LeadContext } from "./send";

// Used by the form API routes once a submission has passed validation: answers the visitor
// first, then sends the lead to Salesforge in the background.
export function queueSalesforgeLead(formId: string, body: Record<string, unknown>) {
  const values: Record<string, unknown> = { ...body };
  // The forms post a country (ISO code) and the national number separately; Salesforge gets
  // the full international number.
  const country = findCountry(String(body.phoneCountry ?? ""));
  if (country && typeof body.phone === "string" && body.phone.trim()) values.phone = `+${country.dial}${body.phone.trim()}`;
  const t = (body.tracking ?? {}) as LeadContext;
  const context: LeadContext = {
    page: typeof t.page === "object" && t.page ? t.page : undefined,
    utm: typeof t.utm === "object" && t.utm ? t.utm : undefined,
  };
  after(() => sendLeadToSalesforge(formId, values, context));
}
