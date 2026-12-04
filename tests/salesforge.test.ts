import { test } from "node:test";
import assert from "node:assert/strict";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type SalesforgeForm } from "@/lib/salesforge/forms";
import { normalizePhone, sendLeadToSalesforge, type SendOptions } from "@/lib/salesforge/send";
import { getSalesforgeSettings } from "@/lib/salesforge/settings";
import { checkForm } from "@/lib/formResponse";
import { CONTACT_RULES } from "@/lib/validation";

const SECRET = "whsec_" + Buffer.from("default-secret-0123456789abcdef").toString("base64");
const ROUTE_SECRET = "whsec_" + Buffer.from("route-secret-0123456789abcdefgh").toString("base64");

type Call = { url: string; headers: Record<string, string>; body: string };

function mock(statuses: number[] = [201]) {
  const calls: Call[] = [];
  const logs: string[] = [];
  const fetchFn = (async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    if (s === 0) throw new Error("network");
    return new Response('{"status":"ok"}', { status: s });
  }) as unknown as typeof fetch;
  const logger = {
    info: (...a: unknown[]) => logs.push(a.join(" ")),
    warn: (...a: unknown[]) => logs.push(a.join(" ")),
    error: (...a: unknown[]) => logs.push(a.join(" ")),
  };
  return { calls, logs, opts: (env: Record<string, string>, extra: Partial<SendOptions> = {}): SendOptions => ({ fetch: fetchFn, logger, env, delaysMs: [1, 1, 1], timeoutMs: 200, ...extra }) };
}

const SUBMISSIONS: Record<string, Record<string, string>> = {
  "contact-inquiry": { name: "Asha Rao", phone: "+919876543210", email: "asha@example.com", topic: "External Webhook Integration", companies: "1 company", message: "Need webhooks", phoneCountry: "IN", sneaky: "x" },
  "organization-registration": { adminName: "Asha Rao", phone: "+919876543210", adminEmail: "asha@example.com", orgName: "Northline", country: "India", currency: "INR (Indian Rupee)", password: "secret123", sneaky: "x" },
};

test("1. every form builds the standard body and calls its listener once", async () => {
  for (const [id, form] of Object.entries(SALESFORGE_FORMS)) {
    const m = mock();
    const r = await sendLeadToSalesforge(id, SUBMISSIONS[id], { page: { url: "https://finzola.com/x", title: "X" }, utm: { source: "google" } }, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/default" }));
    assert.equal(r.delivered, true, id);
    assert.equal(m.calls.length, 1, id);
    assert.equal(m.calls[0].url, "https://sf.test/default");
    const body = JSON.parse(m.calls[0].body);
    assert.equal(body.name, "Asha Rao");
    assert.equal(body.phone, "+919876543210");
    assert.equal(body.email, "asha@example.com");
    assert.deepEqual(body.form, { id, name: form.name });
    assert.match(body.external_id, /^[0-9a-f-]{36}$/);
    assert.deepEqual(body.utm, { source: "google" });
    for (const e of form.extras ?? []) assert.ok(body[e], `${id} extra ${e}`);
    assert.equal(body.sneaky, undefined);
    assert.equal(body.password, undefined);
    assert.equal(m.calls[0].headers["webhook-id"], `lead_${body.external_id}`);
  }
});

test("2. fixed product as is; field product takes the visitor's choice", async () => {
  const m = mock();
  const env = { SALESFORGE_INBOUND_URL: "https://sf.test/d" };
  await sendLeadToSalesforge("organization-registration", SUBMISSIONS["organization-registration"], {}, m.opts(env));
  await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m.opts(env));
  assert.equal(JSON.parse(m.calls[0].body).product, "Organization Onboarding");
  assert.equal(JSON.parse(m.calls[1].body).product, "External Webhook Integration");
});

const ROUTED: Record<string, SalesforgeForm> = {
  booking: { name: "Booking", fields: { name: "name", phone: "phone" }, extras: ["email"], route: "BOOKING" },
  news: { name: "News", fields: { email: "email" } },
};

test("3. a routed form uses the route URL and the route's secret", async () => {
  const m = mock();
  const env = { SALESFORGE_INBOUND_URL: "https://sf.test/d", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_URL_BOOKING: "https://sf.test/b", SALESFORGE_INBOUND_SECRET_BOOKING: ROUTE_SECRET };
  const r = await sendLeadToSalesforge("booking", { name: "A B", phone: "+911234567890" }, {}, m.opts(env, { forms: ROUTED }));
  assert.equal(r.listener, "BOOKING");
  const c = m.calls[0];
  assert.equal(c.url, "https://sf.test/b");
  assert.doesNotThrow(() => new Webhook(ROUTE_SECRET).verify(c.body, c.headers));
  assert.throws(() => new Webhook(SECRET).verify(c.body, c.headers));
});

test("4. missing route URL falls back with one warning; no URL at all logs NOT delivered", async () => {
  const m = mock();
  const r = await sendLeadToSalesforge("booking", { name: "A B", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }, { forms: ROUTED }));
  await sendLeadToSalesforge("booking", { name: "A B", phone: "+911234567890" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }, { forms: ROUTED }));
  assert.equal(r.fallback, true);
  assert.equal(r.listener, "default");
  assert.equal(m.logs.filter((l) => l.includes("SALESFORGE_INBOUND_URL_BOOKING")).length, 1);
  const m2 = mock();
  const r2 = await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m2.opts({}));
  assert.equal(r2.delivered, false);
  assert.equal(m2.calls.length, 0);
  assert.ok(m2.logs.some((l) => l.startsWith("Salesforge lead NOT delivered ")));
});

test("5. an extra named like a lead key is sent as form_<name>", async () => {
  const m = mock();
  await sendLeadToSalesforge("booking", { name: "A B", phone: "+911234567890", email: "x@y.z" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }, { forms: ROUTED }));
  const body = JSON.parse(m.calls[0].body);
  assert.equal(body.form_email, "x@y.z");
  assert.equal(body.email, undefined);
});

test("6. a skipped form (not in the list) sends nothing", async () => {
  const m = mock();
  const r = await sendLeadToSalesforge("alumni-news", { email: "a@b.c" }, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }));
  assert.equal(m.calls.length, 0);
  assert.equal(r.delivered, false);
});

test("7. signature headers verify; token-only sends Bearer + webhook-id", async () => {
  const m = mock();
  await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_TOKEN: "tok" }));
  const c = m.calls[0];
  assert.ok(c.headers["webhook-timestamp"] && c.headers["webhook-signature"] && c.headers["webhook-id"]);
  assert.equal(c.headers.authorization, undefined);
  assert.doesNotThrow(() => new Webhook(SECRET).verify(c.body, c.headers));
  const m2 = mock();
  await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m2.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d", SALESFORGE_INBOUND_TOKEN: "tok" }));
  assert.equal(m2.calls[0].headers.authorization, "Bearer tok");
  assert.ok(m2.calls[0].headers["webhook-id"]);
  assert.equal(m2.calls[0].headers["webhook-signature"], undefined);
});

test("8. 5xx retried with the same webhook-id; 401 not retried and logged in full", async () => {
  const m = mock([503, 500, 201]);
  const r = await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d", SALESFORGE_INBOUND_SECRET: SECRET }));
  assert.equal(r.delivered, true);
  assert.equal(m.calls.length, 3);
  assert.equal(new Set(m.calls.map((c) => c.headers["webhook-id"])).size, 1);
  const m2 = mock([401]);
  const r2 = await sendLeadToSalesforge("contact-inquiry", SUBMISSIONS["contact-inquiry"], {}, m2.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }));
  assert.equal(r2.delivered, false);
  assert.equal(m2.calls.length, 1);
  const line = m2.logs.find((l) => l.startsWith("Salesforge lead NOT delivered "))!;
  const entry = JSON.parse(line.slice("Salesforge lead NOT delivered ".length));
  assert.equal(entry.formId, "contact-inquiry");
  assert.equal(entry.status, 401);
  assert.equal(entry.body.name, "Asha Rao");
});

test("9. Salesforge failing does not break the form submit, and the send was attempted", async () => {
  const m = mock([0]);
  let pending: Promise<unknown> | undefined;
  const req = new Request("http://x/api/contact", { method: "POST", body: JSON.stringify({ ...SUBMISSIONS["contact-inquiry"], phone: "9876543210" }) });
  const res = await checkForm(req, CONTACT_RULES, (body) => {
    pending = sendLeadToSalesforge("contact-inquiry", body, {}, m.opts({ SALESFORGE_INBOUND_URL: "https://sf.test/d" }));
  });
  assert.equal(res.status, 200);
  const r = (await pending) as { delivered: boolean };
  assert.equal(r.delivered, false);
  assert.equal(m.calls.length, 4); // 1 try + 3 retries
});

test("10. phone rules", () => {
  assert.equal(normalizePhone("098765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("0091 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("91 98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("98765 43210", "+91"), "+919876543210");
  assert.equal(normalizePhone("(987) 654-3210"), "9876543210");
});

test("settings reader picks up routes from env", () => {
  const s = getSalesforgeSettings({ SALESFORGE_INBOUND_URL: " https://a ", SALESFORGE_INBOUND_URL_BOOKING: "https://b", SALESFORGE_INBOUND_TOKEN_BOOKING: "t" });
  assert.equal(s.listeners.default.url, "https://a");
  assert.deepEqual(s.listeners.BOOKING, { url: "https://b", secret: undefined, token: "t" });
});
