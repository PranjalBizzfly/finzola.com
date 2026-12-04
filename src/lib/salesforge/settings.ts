// The one Salesforge settings reader. This site has no admin area or settings store, so every
// value comes from environment variables (Vercel project settings, or .env.local in dev).
// Secrets live on the server only; never import this from a client component.

export interface ListenerSettings {
  url?: string;
  secret?: string;
  token?: string;
}

export interface SalesforgeSettings {
  listeners: Record<string, ListenerSettings>; // "default" plus one per route
  defaultCountryCode?: string;
}

type Env = Record<string, string | undefined>;

const clean = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

export function getSalesforgeSettings(env: Env = process.env): SalesforgeSettings {
  const listeners: Record<string, ListenerSettings> = {
    default: {
      url: clean(env.SALESFORGE_INBOUND_URL),
      secret: clean(env.SALESFORGE_INBOUND_SECRET),
      token: clean(env.SALESFORGE_INBOUND_TOKEN),
    },
  };
  for (const key of Object.keys(env)) {
    const m = /^SALESFORGE_INBOUND_URL_([A-Z0-9]+)$/.exec(key);
    if (!m) continue;
    const route = m[1];
    listeners[route] = {
      url: clean(env[key]),
      secret: clean(env[`SALESFORGE_INBOUND_SECRET_${route}`]),
      token: clean(env[`SALESFORGE_INBOUND_TOKEN_${route}`]),
    };
  }
  return { listeners, defaultCountryCode: clean(env.SALESFORGE_DEFAULT_COUNTRY_CODE) };
}
