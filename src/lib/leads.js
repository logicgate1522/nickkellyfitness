// Single integration point for the future backend. Until NEXT_PUBLIC_LEAD_ENDPOINT
// is set, nothing is transmitted and the UI says so.
export async function submitLead(lead) {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  if (!endpoint) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { delivered: false };
  }
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new Error("Lead endpoint rejected the enquiry");
  return { delivered: true };
}
