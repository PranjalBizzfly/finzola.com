// Sends one website lead to a Salesforge inbound webhook, in the Salesforge standard format.
//
// Delivery notes:
// - Callers run this after the visitor's response (Next.js `after()`), so the visitor never waits.
// - Retries are held in memory: they are lost on a restart or deploy. On Vercel the whole retry
//   window (~36 s of waits + up to 10 s per try) must fit the route's maxDuration (set to 90 s
//   on the form routes). Lower `retries` if that limit is ever reduced.
// - A lead that is not delivered is logged as one "Salesforge lead NOT delivered {...}" line.
//   That line holds the visitor's personal data: keep access to the logs restricted.
//   Resend it with `npm run salesforge:test-lead -- --resend <file>`.
import { randomUUID } from "node:crypto";
import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./forms";
import { getSalesforgeSettings, type SalesforgeSettings } from "./settings";

export interface LeadContext {
  page?: { url?: string; title?: string };
  utm?: Record<string, string | undefined>;
}

export interface SendResult {
  delivered: boolean;
  status: number | null;
  body: string;
  webhookId: string | null;
  formId: string;
  listener: string | null;
  fallback: boolean;
}

interface Logger {
  info: (...a: unknown[]) => void;
  warn: (...a: unknown[]) => void;
  error: (...a: unknown[]) => void;
}

export interface SendOptions {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  settings?: SalesforgeSettings | (() => SalesforgeSettings);
  env?: Record<string, string | undefined>;
  logger?: Logger;
  forms?: Record<string, SalesforgeForm>;
  /** send this exact body (used by --resend) instead of building one */
  rawBody?: Record<string, unknown>;
}

const LEAD_KEYS = ["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id"];
const RESERVED = new Set([...LEAD_KEYS, "form", "page", "utm"]);
const SECRET_LIKE = /pass(word)?|otp|card|cvv|token|secret|pin(?!code)/i;
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];

const warnedOnce = new Set<string>();
function warnOnce(logger: Logger, key: string, msg: string) {
  if (warnedOnce.has(key)) return;
  warnedOnce.add(key);
  logger.warn(msg);
}

const cut = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export function normalizePhone(raw: string, countryCode?: string): string {
  let p = raw.replace(/[\s\-.()]/g, "");
  if (!p) return "";
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return "+" + p.slice(2);
  if (!countryCode) return p;
  const code = countryCode.replace(/\D/g, "");
  if (p.startsWith("0")) p = p.slice(1);
  if (p.startsWith(code) && p.length - code.length >= 8) return "+" + p;
  return "+" + code + p;
}

export function buildLeadBody(
  formId: string,
  form: SalesforgeForm,
  submitted: Record<string, unknown>,
  context: LeadContext,
  countryCode?: string,
): Record<string, unknown> {
  const body: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(form.fields)) {
    if (!field) continue;
    let v = cut(submitted[field], key === "notes" ? 4000 : 200);
    if (key === "phone") v = normalizePhone(v, countryCode);
    if (v) body[key] = v;
  }
  for (const field of form.extras ?? []) {
    if (SECRET_LIKE.test(field)) continue;
    const v = cut(submitted[field], 200);
    if (v) body[RESERVED.has(field) ? `form_${field}` : field] = v;
  }
  const p = form.product;
  const product = !p ? "" : "fixed" in p ? p.fixed : "field" in p ? cut(submitted[p.field], 200) : cut(context.page?.title, 200);
  if (product) body.product = product;
  body.external_id = randomUUID();
  body.form = { id: formId, name: form.name };
  const page: Record<string, string> = {};
  const url = cut(context.page?.url, 2000);
  const title = cut(context.page?.title, 200);
  if (url) page.url = url;
  if (title) page.title = title;
  if (Object.keys(page).length) body.page = page;
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = cut(context.utm?.[k], 200);
    if (v) utm[k] = v;
  }
  if (Object.keys(utm).length) body.utm = utm;
  return body;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const isRetry = (s: number) => s === 408 || s === 429 || s >= 500;

/** Never throws. */
export async function sendLeadToSalesforge(
  formId: string,
  submitted: Record<string, unknown>,
  context: LeadContext = {},
  options: SendOptions = {},
): Promise<SendResult> {
  const logger = options.logger ?? console;
  const result: SendResult = { delivered: false, status: null, body: "", webhookId: null, formId, listener: null, fallback: false };
  try {
    const forms = options.forms ?? SALESFORGE_FORMS;
    const form = forms[formId];
    if (!form) {
      logger.error(`Salesforge: unknown form id "${formId}", nothing sent`);
      return result;
    }
    const settings =
      typeof options.settings === "function" ? options.settings() : options.settings ?? getSalesforgeSettings(options.env);

    const payload = options.rawBody ?? buildLeadBody(formId, form, submitted, context, settings.defaultCountryCode);
    if (!payload.name && !payload.first_name) logger.warn(`Salesforge: form "${formId}" lead has no name`);
    if (!payload.phone) logger.warn(`Salesforge: form "${formId}" lead has no phone; it will land in "needs review"`);
    const json = JSON.stringify(payload);
    const webhookId = `lead_${payload.external_id}`;
    result.webhookId = webhookId;

    // Pick the listener.
    let listenerName: string | null = null;
    if (form.route && settings.listeners[form.route]?.url) listenerName = form.route;
    else if (settings.listeners.default?.url) {
      listenerName = "default";
      if (form.route) {
        result.fallback = true;
        warnOnce(logger, `fallback:${form.route}`, `Salesforge: SALESFORGE_INBOUND_URL_${form.route} is not set; form "${formId}" uses the default listener`);
      }
    }
    result.listener = listenerName;
    if (!listenerName) {
      warnOnce(logger, "nolistener", "Salesforge: SALESFORGE_INBOUND_URL is not set; leads are logged, not delivered");
      logNotDelivered(logger, result, payload);
      return result;
    }
    const listener = settings.listeners[listenerName];

    const doFetch = options.fetch ?? fetch;
    const retries = options.retries ?? 3;
    const delays = options.delaysMs ?? [1000, 5000, 30000];
    const timeoutMs = options.timeoutMs ?? 10000;

    for (let attempt = 0; attempt <= retries; attempt++) {
      if (attempt > 0) await sleep(delays[Math.min(attempt - 1, delays.length - 1)]);
      const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
      if (listener.secret) {
        const ts = new Date();
        headers["webhook-timestamp"] = String(Math.floor(ts.getTime() / 1000));
        headers["webhook-signature"] = new Webhook(listener.secret).sign(webhookId, ts, json);
      } else if (listener.token) {
        headers.authorization = `Bearer ${listener.token}`;
      }
      let status = 0;
      let text = "";
      try {
        const res = await doFetch(listener.url!, { method: "POST", headers, body: json, signal: AbortSignal.timeout(timeoutMs) });
        status = res.status;
        text = await res.text().catch(() => "");
      } catch {
        status = 0; // network error or timeout
      }
      result.status = status || null;
      result.body = text;
      if (status >= 200 && status < 300) {
        result.delivered = true;
        if (status === 202 && text.includes('"test"')) logger.info(`Salesforge: ${formId} lead received in test mode`);
        if (status === 202 && text.includes('"needs_review"')) logger.warn(`Salesforge: ${formId} lead needs review (name or phone missing)`);
        return result;
      }
      if (status === 409) {
        result.delivered = true; // phone already known to Salesforge
        return result;
      }
      if (status !== 0 && !isRetry(status)) break;
    }
    logNotDelivered(logger, result, payload);
    return result;
  } catch (err) {
    logger.error("Salesforge: unexpected error", err instanceof Error ? err.message : err);
    return result;
  }
}

function logNotDelivered(logger: Logger, r: SendResult, body: Record<string, unknown>) {
  // Contains personal data — see the note at the top of this file.
  logger.error(
    "Salesforge lead NOT delivered " +
      JSON.stringify({ formId: r.formId, listener: r.listener, status: r.status, webhookId: r.webhookId, body }),
  );
}
