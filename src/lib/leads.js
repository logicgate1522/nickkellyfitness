// Sends an enquiry to /api/lead (or NEXT_PUBLIC_LEAD_ENDPOINT if set). Resolves with { delivered }.
// "delivered: false" means the server has no destination configured yet, and the UI says so honestly.
export async function submitLead(lead) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead";
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
  if (!res.ok) throw new Error("Lead endpoint rejected the enquiry");
  const data = await res.json().catch(() => ({}));
  return { delivered: data.delivered !== false };
}

// Pushes an event to Google Tag Manager / GA4 if the site has one installed. A no-op otherwise.
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  (window.dataLayer = window.dataLayer || []).push({ event, ...params });
}
