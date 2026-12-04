import { checkForm } from "@/lib/formResponse";
import { queueSalesforgeLead } from "@/lib/salesforge/fromRequest";
import { CONTACT_RULES } from "@/lib/validation";

// Room for the Salesforge retries that run after the response (see src/lib/salesforge/send.ts).
export const maxDuration = 90;

// Validates, answers the visitor, then sends the lead to Salesforge in the background.
export function POST(request: Request) {
  return checkForm(request, CONTACT_RULES, (body) => queueSalesforgeLead("contact-inquiry", body));
}
