export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid"] as const;
export type LeadAttribution = Partial<Record<typeof ATTRIBUTION_KEYS[number], string>> & { landingPage?: string };
const STORAGE_KEY = "eea-lead-attribution";

export function captureLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const incoming: LeadAttribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) incoming[key] = value.slice(0, 300);
  }
  try {
    if (Object.keys(incoming).length) {
      incoming.landingPage = window.location.pathname.slice(0, 500);
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }
    return JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "{}") as LeadAttribution;
  } catch { return incoming; }
}

export function attributionSource(attribution: LeadAttribution): "GOOGLE_ADS" | "META_ADS" | "WEBSITE" {
  const source = attribution.utm_source?.toLowerCase() || "";
  const paid = /^(cpc|ppc|paid|paid_social|paidsocial|paid-social|paid_search|paid-search)$/.test(attribution.utm_medium?.toLowerCase() || "");
  if (attribution.gclid || attribution.gbraid || attribution.wbraid || (source === "google" && paid)) return "GOOGLE_ADS";
  // fbclid is also present on organic Facebook links: require paid campaign tagging.
  if (paid && /^(facebook|instagram|meta|fb|ig)$/.test(source)) return "META_ADS";
  return "WEBSITE";
}
