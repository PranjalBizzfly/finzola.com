import { checkForm } from "@/lib/formResponse";
import { queueSalesforgeLead } from "@/lib/salesforge/fromRequest";
import { ADMIN_RULES, ORG_RULES } from "@/lib/validation";

// Room for the Salesforge retries that run after the response (see src/lib/salesforge/send.ts).
export const maxDuration = 90;

// Validates, then sends the lead to Salesforge in the background. Live registration happens
// on the Finzola portal. Passwords never reach this route.
export function POST(request: Request) {
  return checkForm(request, { ...ORG_RULES, ...ADMIN_RULES }, (body) =>
    queueSalesforgeLead("organization-registration", body),
  );
}
