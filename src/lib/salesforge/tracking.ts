// Browser side: remembers the utm_* values of the first landing URL for this session and
// returns the page + utm data that Salesforge leads carry. No secrets here.
const KEY = "salesforge_utm";
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"];

export function captureSalesforgeUtm() {
  if (typeof window === "undefined" || sessionStorage.getItem(KEY)) return;
  const params = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = params.get(`utm_${k}`);
    if (v) utm[k] = v.slice(0, 200);
  }
  sessionStorage.setItem(KEY, JSON.stringify(utm));
}

export function salesforgeTracking() {
  let utm: Record<string, string> = {};
  try {
    utm = JSON.parse(sessionStorage.getItem(KEY) || "{}");
  } catch {}
  return { page: { url: location.href, title: document.title }, utm };
}
