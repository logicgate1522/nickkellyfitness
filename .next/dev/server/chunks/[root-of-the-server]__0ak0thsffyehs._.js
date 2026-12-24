module.exports=["[project]/src/app/api/lead/route.js [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
// Receives enquiries from the website and forwards them. Configure at least one destination:
//   LEAD_WEBHOOK_URL    any JSON webhook (Zapier, Make, n8n, a CRM, a Slack/Discord incoming webhook)
//   RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)   an email to Nick for every lead
// With neither set the lead is only logged and the form says it is in preview mode.
const clean = (v, n = 200)=>typeof v === "string" ? v.trim().slice(0, n) : "";
async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return Response.json({
            error: "Bad request"
        }, {
            status: 400
        });
    }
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
        page: clean(body.sourcePage, 120),
        referrer: clean(body.referrer, 200),
        campaign: body.campaign && typeof body.campaign === "object" ? body.campaign : {},
        receivedAt: new Date().toISOString()
    };
    if (!lead.name || !lead.contact) return Response.json({
        error: "Missing details"
    }, {
        status: 422
    });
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
        lead.page && `From page: ${lead.page}`
    ].filter(Boolean).join("\n");
    const jobs = [];
    if (process.env.LEAD_WEBHOOK_URL) {
        jobs.push(fetch(process.env.LEAD_WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...lead,
                text,
                content: text
            })
        }));
    }
    if (process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL) {
        jobs.push(fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: process.env.LEAD_FROM_EMAIL || "Nick Kelly Fitness <onboarding@resend.dev>",
                to: [
                    process.env.LEAD_TO_EMAIL
                ],
                subject: `New enquiry: ${lead.name}`,
                text
            })
        }));
    }
    if (!jobs.length) {
        console.log("[lead] no destination configured:\n" + text);
        return Response.json({
            delivered: false
        });
    }
    const results = await Promise.allSettled(jobs);
    const ok = results.some((r)=>r.status === "fulfilled" && r.value.ok);
    return Response.json({
        delivered: ok
    }, {
        status: ok ? 200 : 502
    });
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ak0thsffyehs._.js.map