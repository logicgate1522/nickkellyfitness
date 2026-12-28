// Sends an enquiry to /api/lead (or NEXT_PUBLIC_LEAD_ENDPOINT if set). Resolves with { delivered }.
// "delivered: false" means the server has no destination configured yet, and the UI says so honestly.
export async function submitLead(lead) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead";
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
  if (!res.ok) throw new Error("Lead endpoint rejected the enquiry");
  const data = await res.json().catch(() => ({}));
  return { delivered: data.delivered !== false };
}

// Where the visitor came from. Ad parameters (utm_*, fbclid, gclid) are kept for the visit, so a lead who browses first
// and enquires later is still credited to the ad that brought them.
export function campaignParams() {
  if (typeof window === "undefined") return {};
  const keep = (k) => k.startsWith("utm_") || k === "fbclid" || k === "gclid";
  const now = Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([k]) => keep(k)));
  try {
    const saved = JSON.parse(sessionStorage.getItem("nk_campaign") || "{}");
    const merged = Object.keys(now).length ? { ...saved, ...now } : saved;
    if (Object.keys(now).length) sessionStorage.setItem("nk_campaign", JSON.stringify(merged));
    return merged;
  } catch { return now; }
}

// Pushes an event to Google Tag Manager / GA4 if the site has one installed. A no-op otherwise.
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  (window.dataLayer = window.dataLayer || []).push({ event, ...params });
}
