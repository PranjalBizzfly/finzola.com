// Sends test leads to Salesforge through the real sender and forms list, with no retries.
//   npm run salesforge:test-lead -- --form contact-inquiry
//   npm run salesforge:test-lead -- --all
//   npm run salesforge:test-lead -- --resend not-delivered.txt
import { readFileSync } from "node:fs";
import { SALESFORGE_FORMS } from "@/lib/salesforge/forms";
import { sendLeadToSalesforge, type SendResult } from "@/lib/salesforge/send";
import { getSalesforgeSettings } from "@/lib/salesforge/settings";

const SAMPLE: Record<string, string> = {
  companies: "2-5 companies",
  orgName: "Test Org Pvt Ltd",
  country: "India",
  currency: "INR (Indian Rupee)",
};

function testValues(formId: string): Record<string, string> {
  const form = SALESFORGE_FORMS[formId];
  const code = getSalesforgeSettings().defaultCountryCode ?? "";
  const digits = String(Math.floor(1e9 + Math.random() * 9e9)); // new number each run
  const v: Record<string, string> = {};
  const f = form.fields;
  if (f.name) v[f.name] = `Test Lead (${formId})`;
  if (f.phone) v[f.phone] = code + digits;
  if (f.email) v[f.email] = "test.lead@example.com";
  if (f.notes) v[f.notes] = "Test from finzola.com";
  for (const e of form.extras ?? []) v[e] = SAMPLE[e] ?? "sample";
  if (form.product && "field" in form.product) v[form.product.field] = form.product.options[0];
  return v;
}

async function main() {
  const print = (r: SendResult) => console.log(`${r.formId} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${r.body}`);
  const opts = { retries: 0 };
  const [cmd, arg] = process.argv.slice(2);
  const results: SendResult[] = [];
  const page = { url: "https://finzola.com/salesforge-test", title: "Salesforge test lead" };

  if (cmd === "--form" && arg && SALESFORGE_FORMS[arg]) {
    results.push(await sendLeadToSalesforge(arg, testValues(arg), { page }, opts));
  } else if (cmd === "--all") {
    for (const id of Object.keys(SALESFORGE_FORMS)) results.push(await sendLeadToSalesforge(id, testValues(id), { page }, opts));
  } else if (cmd === "--resend" && arg) {
    const text = readFileSync(arg, "utf8");
    const entry = JSON.parse(text.slice(text.indexOf("{")));
    const body = entry.body as Record<string, unknown>;
    const formId = (body.form as { id: string }).id;
    results.push(await sendLeadToSalesforge(formId, {}, {}, { ...opts, rawBody: body }));
  } else {
    console.log(`Usage: --form <id> | --all | --resend <file>\nForms: ${Object.keys(SALESFORGE_FORMS).join(", ")}`);
    process.exit(1);
  }
  results.forEach(print);
  process.exit(results.every((r) => r.delivered) ? 0 : 1);
}

main();
