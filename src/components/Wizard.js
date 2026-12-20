"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";
import { feelings, programmeOptions, serviceFromHints, serviceOptions } from "@/lib/studio";
import Icon from "./Icon";

const times = ["Morning", "Afternoon", "Evening", "Any time"];
const stages = ["Choose your training", "Leave your details", "Nick gets in touch"];
// Three plain choices up front; the finer ones are optional, further down.
const choices = [
  { id: "1to1", title: "At my home", sub: "Nick comes to you", icon: "home" },
  { id: "online", title: "Online", sub: "Live, from anywhere", icon: "screen" },
  { id: "consult", title: "Not sure yet", sub: "Just a free chat", icon: "chat" },
];
const isEmail = (v) => v.includes("@");

// Booking in two steps: what you want, then how to reach you. Used in the dialog, /book, /contact and area pages.
export default function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", onNavigate, autoFocus = false, layout = "page" }) {
  const Heading = heading;
  const uid = useId();
  const top = useRef(null);
  const moved = useRef(false);
  const preset = serviceFromHints({ train, service });
  const programme = /awaken/i.test(service) ? "awaken" : /evolve/i.test(service) ? "evolve" : /transform/i.test(service) ? "transform" : "";
  const [a, setA] = useState({ service: preset, town, time: "", name: "", reply: "WhatsApp", contact: "", found: "" });
  const [step, setStep] = useState(preset ? 1 : 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const set = (patch) => { setA((x) => ({ ...x, ...patch })); setErrors({}); };

  const svc = serviceOptions.find((s) => s.id === a.service);
  const trainVal = svc?.train || "unsure";
  const local = trainVal === "home" || trainVal === "unsure";
  const coverage = local && a.town ? checkCoverage(a.town) : { status: "empty" };
  const feel = feelings.find((f) => f.id === feeling);
  const plan = programmeOptions.find((p) => p[0] === programme)?.[1] ?? "";
  const done = status === "done";
  const stage = done ? 2 : step;
  // one box takes either, so nobody has to choose first
  const method = isEmail(a.contact) ? "Email" : a.reply;
  const kinds = serviceOptions.filter((o) => (local && a.service !== "consult" ? o.train === "home" : o.train === "online" || o.train === "classes"));

  const go = (n) => { moved.current = true; setStep(n); track("studio_step", { step: n ? "you" : "service" }); };
  useEffect(() => { if (moved.current || autoFocus) top.current?.focus({ preventScroll: !moved.current }); }, [step, status, autoFocus]);
  useEffect(() => { track("studio_open", { preset: preset || "none" }); }, [preset]);

  const message = [
    `Hi Nick, I'm ${a.name.trim() || "interested in coaching"}.`,
    svc && `I'd like: ${svc.title}`,
    local && a.town && `Location: ${a.town}`,
    a.time && `Best time: ${a.time}`,
    plan && `Programme interest: ${plan}`,
    a.contact && `Reach me by ${method}: ${a.contact}`,
  ].filter(Boolean).join("\n");

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!a.name.trim()) err.name = "Please add your first name.";
    const v = a.contact.trim();
    if (isEmail(v) ? !/^\S+@\S+\.\S{2,}$/.test(v) : !/^\+?[\d\s()-]{10,17}$/.test(v)) err.contact = "Please enter a mobile number or email address.";
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus(); return; }
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        name: a.name, contact: a.contact, method, train: trainVal, town: local ? a.town : "", coverage: coverage.status,
        goal: feel?.goal || goal, sentiment: feel?.label ?? "", service: svc?.title || service, times: a.time, programme: plan, found: a.found,
        sourcePage: window.location.pathname, referrer: document.referrer, campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      moved.current = true; setResult(res); setStatus("done");
      track("generate_lead", { service: a.service, train: trainVal, feeling });
    } catch { setStatus("error"); }
  }

  const field = (key, label, props) => (
    <div className="bk-field">
      <label htmlFor={`${uid}-${key}`}>{label}</label>
      <input id={`${uid}-${key}`} value={a[key]} onChange={(e) => set({ [key]: e.target.value })} aria-invalid={!!errors[key]} {...props} />
      {errors[key] && <p className="bk-err" role="alert">{errors[key]}</p>}
    </div>
  );

  return (
    <div className={`bk bk-${layout}`}>
      <div className="bk-grid">
        <aside className="bk-side">
          <div className="bk-nick">
            <Image src="/images/nick-real.jpg" alt="Nick Kelly" width={72} height={72} />
            <p><b>Free 15-minute call</b>with Nick Kelly</p>
          </div>
          <ol>
            {stages.map((s, i) => <li key={s} data-on={i === stage} data-done={i < stage || done}><span>{i < stage || done ? <Icon name="check" size={15} /> : i + 1}</span>{s}</li>)}
          </ol>
          <p className="bk-promise">No cost, no obligation and no hard sell.</p>
          <div className="bk-direct">
            <a href={site.phoneHref}><Icon name="phone" size={16} /> {site.phoneDisplay}</a>
            <a href={waLink(message)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={16} /> WhatsApp</a>
          </div>
        </aside>

        <div className="bk-main">
          {done ? (
            <div className="bk-step bk-done">
              <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" pathLength="100" /><path d="M24 41l11 11 21-23" pathLength="100" /></svg>
              <Heading ref={top} tabIndex={-1} className="bk-q">{result.delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`}</Heading>
              <p>Nick reads every request personally and will contact you by {method === "WhatsApp" ? method : method.toLowerCase()} to arrange your free call.</p>
              {!result.delivered && <p className="bk-preview"><strong>Preview mode:</strong> the form isn&apos;t connected to Nick&apos;s inbox yet, so nothing was sent. Use WhatsApp to reach him now.</p>}
              <a className="bk-btn" href={waLink(message)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> {result.delivered ? "Say hello on WhatsApp" : "Send my request on WhatsApp"}</a>
            </div>
          ) : step === 0 ? (
            <div className="bk-step" key="what">
              <p className="bk-count">Step 1 of 2</p>
              <Heading ref={top} tabIndex={-1} className="bk-q">What would you like?</Heading>
              <div className="bk-choices" role="group" aria-label="Choose what to book">
                {choices.map((o, i) => (
                  <button key={o.id} type="button" style={{ "--i": i }} onClick={() => { set({ service: o.id }); go(1); }}>
                    <span><Icon name={o.icon} size={22} /></span>
                    <b>{o.title}<small>{o.sub}</small></b>
                    <Icon name="arrow" size={16} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form className="bk-step" key="you" onSubmit={submit} noValidate>
              <p className="bk-count">Step 2 of 2</p>
              <Heading ref={top} tabIndex={-1} className="bk-q">How can Nick reach you?</Heading>
              <p className="bk-chosen"><Icon name={svc?.icon || "chat"} size={16} /> {svc?.title || "Free chat"}{plan && ` · ${plan}`}<button type="button" onClick={() => go(0)}>Change</button></p>
              {field("name", "First name", { autoComplete: "given-name" })}
              {field("contact", "Mobile number or email", { inputMode: "email", autoComplete: "on" })}
              <details className="bk-more">
                <summary>Add more detail <em>optional</em></summary>
                {a.service !== "consult" && (<>
                  <p className="bk-label">Type of training</p>
                  <div className="bk-times" role="group" aria-label="Type of training">
                    {kinds.map((o) => <button key={o.id} type="button" aria-pressed={a.service === o.id} onClick={() => set({ service: o.id })}>{o.title}</button>)}
                  </div>
                </>)}
                {local && field("town", "Town or postcode", { autoComplete: "postal-code" })}
                {local && coverage.status !== "empty" && (
                  <p className="bk-note" data-s={coverage.status} aria-live="polite">
                    {coverage.status === "covered" && `${coverage.label}: Nick can come to you.`}
                    {coverage.status === "likely" && `${coverage.label} looks within reach. Nick will confirm the journey.`}
                    {coverage.status === "outside" && "That's outside the home-training area, but online coaching works brilliantly."}
                    {coverage.status === "unsure" && "Nick will check that one, or you can train online."}
                  </p>
                )}
                <p className="bk-label">Best time to call</p>
                <div className="bk-times" role="group" aria-label="Best time to call">
                  {times.map((t) => <button key={t} type="button" aria-pressed={a.time === t} onClick={() => set({ time: a.time === t ? "" : t })}>{t}</button>)}
                </div>
                {!isEmail(a.contact) && (<>
                  <p className="bk-label">Reply by</p>
                  <div className="bk-seg" role="group" aria-label="Reply by">
                    {["WhatsApp", "Phone"].map((m) => <button key={m} type="button" aria-pressed={a.reply === m} onClick={() => set({ reply: m })}>{m}</button>)}
                  </div>
                </>)}
                <div className="bk-field">
                  <label htmlFor={`${uid}-found`}>How did you find Nick?</label>
                  <select id={`${uid}-found`} value={a.found} onChange={(e) => set({ found: e.target.value })}>
                    <option value="">Choose one</option>
                    {["Google search", "Google Maps", "AI assistant", "Instagram", "Facebook", "Recommendation"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </details>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="bk-err" role="alert">Something went wrong. Please try again, or <a href={waLink(message)}>message Nick on WhatsApp</a>.</p>}
              <button className="bk-btn" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> Sending</> : <>Request my free call <Icon name="arrow" size={18} /></>}</button>
              <p className="bk-fine"><Icon name="lock" size={13} /> Private. Used only to reply to you. <Link href="/privacy" onClick={onNavigate}>Privacy</Link></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
