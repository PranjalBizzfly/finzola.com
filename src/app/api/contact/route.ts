import { checkForm } from "@/lib/formResponse";
import { CONTACT_RULES } from "@/lib/validation";

// Validates only. No inbox or CRM is connected yet, so nothing is stored or sent.
export function POST(request: Request) {
  return checkForm(request, CONTACT_RULES);
}
