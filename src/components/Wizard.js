"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";
import { feelings, mirror, programmeOptions, serviceFromHints, serviceOptions } from "@/lib/studio";
import { testimonials } from "@/lib/content";
import Icon from "./Icon";

const times = ["Morning", "Afternoon", "Evening"];
// What happens, in order. The side panel shows it on wide layouts.
const stages = [
  ["Choose your training", "Home, online or a chat"],
  ["Your goal", "So Nick can prepare"],
  ["Your details", "Name and a number"],
  ["Free 15-minute call", "Goals and questions, no pressure"],
];
// Three plain choices up front; the finer ones are optional, further down.
const choices = [
  { id: "1to1", title: "At my home", sub: "Nick brings everything to your home or garden", icon: "home" },
  { id: "online", title: "Online", sub: "Live 1-to-1 video sessions, wherever you are", icon: "screen" },
  { id: "consult", title: "Not sure yet", sub: "A free 15-minute chat to work out what suits you", icon: "chat" },
];
// Plain goal titles for the one-tap goal step; ids match feelings so Nick's reply (mirror) still fits.
const goals = {
  returning: ["Get back into it", "It's been a while"],
  stuck: ["Beat a plateau", "Progress has stalled"],
  later: ["Stay strong", "Strength, balance, mobility"],
  partner: ["Train together", "With a partner or friend"],
  accountable: ["Stay consistent", "Someone to keep me going"],
};
// UK by default: "07700 900123" or "7700 900123" become +44; anyone abroad types their own +code.
const digits = (v) => v.replace(/[\s()-]/g, "");
function phoneFrom(v) {
  const d = digits(v);
  if (/^\+\d{8,15}$/.test(d)) return d;
  if (/^0?\d{9,10}$/.test(d)) return `+44${d.replace(/^0/, "")}`;
  return "";
}
function UkFlag({ id }) {
  return (
    <svg viewBox="0 0 60 30" width="24" height="12" aria-hidden="true">
      <clipPath id={id}><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
      <path d="M0 0v30h60V0z" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${id})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
const voice = testimonials.find((t) => t.name === "Simon");

// Booking in three steps: what you want (one tap), your goal (one tap), then how to reach you. Used in the dialog, /book, /contact and area pages.
export default function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", onNavigate, autoFocus = false, layout = "page" }) {
  const Heading = heading;
  const uid = useId();
  const top = useRef(null);
  const moved = useRef(false);
  const preset = serviceFromHints({ train, service });
  const programme = /awaken/i.test(service) ? "awaken" : /evolve/i.test(service) ? "evolve" : /transform/i.test(service) ? "transform" : "";
  const [a, setA] = useState({ service: preset, feeling: feelings.some((f) => f.id === feeling) ? feeling : "", town, time: "", name: "", reply: "WhatsApp", contact: "", byEmail: false, found: "" });
  const [step, setStep] = useState(preset ? (a.feeling ? 2 : 1) : 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const set = (patch) => { setA((x) => ({ ...x, ...patch })); setErrors({}); };

  const svc = serviceOptions.find((s) => s.id === a.service);
  const trainVal = svc?.train || "unsure";
  const local = trainVal === "home" || trainVal === "unsure";
  const coverage = local && a.town ? checkCoverage(a.town) : { status: "empty" };
  const feel = feelings.find((f) => f.id === a.feeling);
  const plan = programmeOptions.find((p) => p[0] === programme)?.[1] ?? "";
  const done = status === "done";
  const stage = done ? 3 : step;
  const method = a.byEmail ? "Email" : a.reply;
  const contact = a.byEmail ? a.contact.trim() : phoneFrom(a.contact);

  const go = (n) => { moved.current = true; setStep(n); track("studio_step", { step: ["service", "goal", "you"][n] }); };
  useEffect(() => { if (moved.current || autoFocus) top.current?.focus({ preventScroll: !moved.current }); }, [step, status, autoFocus]);
  useEffect(() => { track("studio_open", { preset: preset || "none" }); }, [preset]);

  const message = [
    `Hi Nick, I'm ${a.name.trim() || "interested in coaching"}.`,
    svc && `I'd like: ${svc.title}`,
    feel && `Goal: ${goals[feel.id][0]}`,
    local && a.town && `Location: ${a.town}`,
    a.time && `Best time: ${a.time}`,
    plan && `Programme interest: ${plan}`,
    contact && `Reach me by ${method}: ${contact}`,
  ].filter(Boolean).join("\n");

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!a.name.trim()) err.name = "Please add your first name.";
    if (a.byEmail ? !/^\S+@\S+\.\S{2,}$/.test(contact) : !contact) err.contact = a.byEmail ? "Please enter your email address." : "Please enter your mobile number.";
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus(); return; }
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        name: a.name, contact, method, train: trainVal, town: local ? a.town : "", coverage: coverage.status,
        goal: feel?.goal || goal, sentiment: feel ? goals[feel.id][0] : "", service: svc?.title || service, times: a.time, programme: plan, found: a.found,
        sourcePage: window.location.pathname, referrer: document.referrer, campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      moved.current = true; setResult(res); setStatus("done");
      track("generate_lead", { service: a.service, train: trainVal, feeling: a.feeling });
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
            {stages.map(([s, sub], i) => <li key={s} data-on={i === stage} data-done={i < stage || done}><span>{i < stage || done ? <Icon name="check" size={15} /> : i + 1}</span><b>{s}<small>{sub}</small></b></li>)}
          </ol>
          <p className="bk-direct-label">Prefer to talk?</p>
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
              <p className="bk-count">Step 1 of 3</p>
              <Heading ref={top} tabIndex={-1} className="bk-q">How would you like to train?</Heading>
              <div className="bk-choices" role="group" aria-label="Choose what to book">
                {choices.map((o, i) => (
                  <button key={o.id} type="button" style={{ "--i": i }} onClick={() => { set({ service: o.id }); go(1); }}>
                    <span><Icon name={o.icon} size={24} /></span>
                    <b>{o.title}<small>{o.sub}</small></b>
                    <Icon name="arrow" size={18} />
                  </button>
                ))}
              </div>
              <p className="bk-hint"><Icon name="check" size={15} /> Free, no obligation and no hard sell. Nick replies personally.</p>
              {voice && <figure className="bk-voice"><Icon name="star" size={18} /><blockquote>&ldquo;{voice.quote}&rdquo;</blockquote><figcaption>{voice.name}, client</figcaption></figure>}
            </div>
          ) : step === 1 ? (
            <div className="bk-step" key="goal">
              <p className="bk-count"><button type="button" className="bk-back" onClick={() => go(0)} aria-label="Back to step 1"><Icon name="back" size={14} /></button> Step 2 of 3</p>
              <Heading ref={top} tabIndex={-1} className="bk-q">What&apos;s your main goal?</Heading>
              <div className="bk-goals" role="group" aria-label="Choose your main goal">
                {feelings.map((f, i) => (
                  <button key={f.id} type="button" data-tone={i} style={{ "--i": i }} aria-pressed={a.feeling === f.id} onClick={() => { set({ feeling: f.id }); go(2); }}>
                    <span><Icon name={f.icon} size={22} /></span><b>{goals[f.id][0]}</b><small>{goals[f.id][1]}</small>
                  </button>
                ))}
                <button type="button" data-tone="5" style={{ "--i": 5 }} onClick={() => { set({ feeling: "" }); go(2); }}>
                  <span><Icon name="chat" size={22} /></span><b>Not sure yet</b><small>We&apos;ll work it out on the call</small>
                </button>
              </div>
              <div className="bk-call">
                <p>On your free call, you&apos;ll talk through</p>
                <ul>
                  <li><span><Icon name="trophy" size={18} /></span>Your goal and history</li>
                  <li><span><Icon name="heart" size={18} /></span>Any aches or worries</li>
                  <li><span><Icon name="calendar" size={18} /></span>How sessions fit your week</li>
                </ul>
              </div>
            </div>
          ) : (
            <form className="bk-step" key="you" onSubmit={submit} noValidate>
              <p className="bk-count"><button type="button" className="bk-back" onClick={() => go(1)} aria-label="Back to step 2"><Icon name="back" size={14} /></button> Step 3 of 3</p>
              <Heading ref={top} tabIndex={-1} className="bk-q">Where can Nick reach you?</Heading>
              <div className="bk-recap">
                <button type="button" onClick={() => go(0)} aria-label={`Change training: ${svc?.title || "A free chat"}`}><Icon name={svc?.icon || "chat"} size={15} /> {svc?.title || "A free chat"}{plan && ` · ${plan}`}</button>
                <button type="button" onClick={() => go(1)} aria-label={feel ? `Change goal: ${goals[feel.id][0]}` : "Add a goal"}><Icon name={feel?.icon || "plus"} size={15} /> {feel ? goals[feel.id][0] : "Add a goal"}</button>
              </div>
              {field("name", "First name", { autoComplete: "given-name" })}
              {a.byEmail ? field("contact", "Email address", { type: "email", inputMode: "email", autoComplete: "email" }) : (
                <div className="bk-field">
                  <label htmlFor={`${uid}-contact`}>Mobile number</label>
                  <div className="bk-phone" data-invalid={!!errors.contact}>
                    <span><UkFlag id={`uk${uid.replace(/[^\w]/g, "")}`} /> +44</span>
                    <input id={`${uid}-contact`} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="7700 900123" value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!errors.contact} aria-describedby={`${uid}-phint`} />
                  </div>
                  {errors.contact && <p className="bk-err" role="alert">{errors.contact}</p>}
                  <p className="bk-phint" id={`${uid}-phint`}>Outside the UK? Start with your country code, like +971.</p>
                </div>
              )}
              <button type="button" className="bk-swap" onClick={() => set({ byEmail: !a.byEmail, contact: "" })}>{a.byEmail ? "Use my mobile instead" : "Use email instead"}</button>
              <details className="bk-more">
                <summary>Add more detail <em>optional</em></summary>
                <div className="bk-extra">
                  {local && (
                    <div className="bk-row">
                      <label htmlFor={`${uid}-town`}>Town</label>
                      <input id={`${uid}-town`} placeholder="Town or postcode" autoComplete="postal-code" value={a.town} onChange={(e) => set({ town: e.target.value })} />
                    </div>
                  )}
                  {local && coverage.status !== "empty" && (
                    <p className="bk-note" data-s={coverage.status} aria-live="polite">
                      {coverage.status === "covered" && `${coverage.label}: Nick can come to you.`}
                      {coverage.status === "likely" && `${coverage.label} looks within reach. Nick will confirm the journey.`}
                      {coverage.status === "outside" && "That's outside the home-training area, but online coaching works brilliantly."}
                      {coverage.status === "unsure" && "Nick will check that one, or you can train online."}
                    </p>
                  )}
                  <div className="bk-row" role="group" aria-label="Best time to call">
                    <span>Best time</span>
                    <div className="bk-pills">{times.map((t) => <button key={t} type="button" aria-pressed={a.time === t} onClick={() => set({ time: a.time === t ? "" : t })}>{t}</button>)}</div>
                  </div>
                  {!a.byEmail && (
                    <div className="bk-row" role="group" aria-label="Reply by">
                      <span>Reply by</span>
                      <div className="bk-pills">{["WhatsApp", "Phone"].map((m) => <button key={m} type="button" aria-pressed={a.reply === m} onClick={() => set({ reply: m })}><Icon name={m === "WhatsApp" ? "chat" : "phone"} size={14} /> {m}</button>)}</div>
                    </div>
                  )}
                  <div className="bk-row">
                    <label htmlFor={`${uid}-found`}>Found Nick via</label>
                    <select id={`${uid}-found`} value={a.found} onChange={(e) => set({ found: e.target.value })}>
                      <option value="">Choose one</option>
                      {["Google search", "Google Maps", "AI assistant", "Instagram", "Facebook", "Recommendation"].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
              </details>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="bk-err" role="alert">Something went wrong. Please try again, or <a href={waLink(message)}>message Nick on WhatsApp</a>.</p>}
              <button className="bk-btn" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> Sending</> : <>Request my free call <Icon name="arrow" size={18} /></>}</button>
              {feel && <p className="bk-mirror"><b>Nick:</b> {mirror[feel.id]}</p>}
              <p className="bk-fine"><Icon name="lock" size={13} /> Private. Only Nick sees this. <Link href="/privacy" onClick={onNavigate}>Privacy</Link></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
