// Receives enquiries from the website and forwards them. Configure at least one destination:
//   LEAD_WEBHOOK_URL    any JSON webhook (Zapier, Make, n8n, a CRM, a Slack/Discord incoming webhook)
//   RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)   an email to Nick for every lead
// With neither set the lead is only logged and the form says it is in preview mode.
const clean = (v, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Bad request" }, { status: 400 }); }

  const lead = {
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
    lead.page && `From page: ${lead.page}`,
  ].filter(Boolean).join("\n");

  const jobs = [];
  if (process.env.LEAD_WEBHOOK_URL) {
    jobs.push(fetch(process.env.LEAD_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, text, content: text }) }));
  }
  if (process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL) {
    jobs.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.LEAD_FROM_EMAIL || "Nick Kelly Fitness <onboarding@resend.dev>", to: [process.env.LEAD_TO_EMAIL], subject: `New enquiry: ${lead.name}`, text }),
    }));
  }
  if (!jobs.length) {
    console.log("[lead] no destination configured:\n" + text);
    return Response.json({ delivered: false });
  }
  const results = await Promise.allSettled(jobs);
  const ok = results.some((r) => r.status === "fulfilled" && r.value.ok);
  return Response.json({ delivered: ok }, { status: ok ? 200 : 502 });
}
