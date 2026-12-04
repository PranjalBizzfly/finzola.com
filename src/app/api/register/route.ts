import { checkForm } from "@/lib/formResponse";
import { ADMIN_RULES, ORG_RULES } from "@/lib/validation";

// Validates only. Live registration happens on the Finzola portal.
export function POST(request: Request) {
  return checkForm(request, { ...ORG_RULES, ...ADMIN_RULES });
}
