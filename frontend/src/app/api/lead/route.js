import { site } from "@/lib/site";

// Receives enquiries from the website. The record is kept by the backend (Django admin is the dashboard).
//   LEAD_API_URL + LEAD_API_TOKEN   the backend that saves every enquiry
//   LEAD_WEBHOOK_URL                optional extra notification to any JSON webhook
//   RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)   optional email for every lead
// With nothing set the form says it is in preview mode.
const clean = (v, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }

  // A follow-up from the thank-you page ("how did you hear about us"): sent as a short note, never saved as a new enquiry.
  if (body.followUp) {
    const who = clean(body.name, 80) || "A new enquirer";
    const found = clean(body.found, 40);
    if (!found) return Response.json({ error: "Missing details" }, { status: 422 });
    const note = `Heard about I via: ${found}\nFrom the enquiry by: ${who}`;
    const { LEAD_WEBHOOK_URL, RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;
    const send = (url, payload, headers = {}) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000) });
    const jobs = [];
    if (LEAD_WEBHOOK_URL) jobs.push(send(LEAD_WEBHOOK_URL, { text: note, content: note, name: who, found }));
    if (RESEND_API_KEY && LEAD_TO_EMAIL) jobs.push(send("https://api.resend.com/emails", { from: LEAD_FROM_EMAIL || "Nick Kelly Fitness <onboarding@resend.dev>", to: [LEAD_TO_EMAIL], subject: `How ${who} found you: ${found}`, text: note }, { Authorization: `Bearer ${RESEND_API_KEY}` }));
    if (!jobs.length) return Response.json({ delivered: false });
    const results = await Promise.allSettled(jobs);
    return Response.json({ delivered: results.some((r) => r.status === "fulfilled" && r.value.ok) });
  }

  const lead = {
    site: new URL(site.url).host,
    name: clean(body.name, 80),
    contact: clean(body.contact, 120),
    method: clean(body.method, 20),
    train: clean(body.train, 20),
    town: clean(body.town, 80),
    goal: clean(body.goal, 40),
    feeling: clean(body.sentiment, 120),
    barrier: clean(body.barrier, 120),
    service: clean(body.service, 120),
    times: clean(body.times, 200),
    start: clean(body.start, 40),
    programme: clean(body.programme, 40),
    callVia: clean(body.callVia, 40),
    coverage: clean(body.coverage, 20),
    found: clean(body.found, 40),
    page: clean(body.sourcePage, 120),
    referrer: clean(body.referrer, 200),
    campaign: body.campaign && typeof body.campaign === "object" ? body.campaign : {},
    receivedAt: new Date().toISOString(),
  };
  if (!lead.name || !lead.contact) return Response.json({ error: "Missing details" }, { status: 422 });

  const text = [
    `New enquiry: ${lead.name}`,
    `${lead.method || "Contact"}: ${lead.contact}`,
    lead.train && `Format: ${lead.train}`,
    lead.town && `Town: ${lead.town} (${lead.coverage || "unchecked"})`,
    lead.feeling && `Feeling: ${lead.feeling}`,
    lead.barrier && `Held back by: ${lead.barrier}`,
    lead.goal && `Goal: ${lead.goal}`,
    lead.service && `Wants: ${lead.service}`,
    lead.times && `Preferred times: ${lead.times}`,
    lead.start && `Starting: ${lead.start}`,
    lead.programme && `Programme interest: ${lead.programme}`,
    lead.callVia && `Free call by: ${lead.callVia}`,
    lead.found && `Found via: ${lead.found}`,
    `Website: ${lead.site}`,
    lead.page && `From page: ${lead.page}`,
  ].filter(Boolean).join("\n");

  const jobs = [];
  const post = (url, body, headers = {}) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
  const { LEAD_API_URL, LEAD_API_TOKEN, LEAD_WEBHOOK_URL, RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;

  if (LEAD_API_URL) {
    jobs.push(post(`${LEAD_API_URL}/api/enquiries/`, lead, { Authorization: `Bearer ${LEAD_API_TOKEN}` }));
  }
  if (LEAD_WEBHOOK_URL) {
    jobs.push(post(LEAD_WEBHOOK_URL, { ...lead, text, content: text }));
  }
  if (RESEND_API_KEY && LEAD_TO_EMAIL) {
    jobs.push(post("https://api.resend.com/emails",
      { from: LEAD_FROM_EMAIL || "Nick Kelly Fitness <onboarding@resend.dev>", to: [LEAD_TO_EMAIL], subject: `New enquiry: ${lead.name}`, text },
      { Authorization: `Bearer ${RESEND_API_KEY}` }));
  }
  if (!jobs.length) {
    console.warn("[lead] no destination configured; enquiry not delivered");
    return Response.json({ delivered: false });
  }
  const results = await Promise.allSettled(jobs);
  const succeeded = (r) => r.status === "fulfilled" && r.value.ok;
  // With a backend configured, "delivered" means it saved the record; notifications are extras.
  const ok = LEAD_API_URL ? succeeded(results[0]) : results.some(succeeded);
  if (results.some((r) => !succeeded(r))) console.error("[lead] a destination failed:", results.map((r) => (r.status === "fulfilled" ? r.value.status : r.reason?.name)));
  return Response.json({ delivered: ok }, { status: ok ? 200 : 502 });
}
