"use client";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "../Icon";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";

const kinds = [
  { id: "home", title: "At my home", sub: "Nick comes to you", icon: "home", train: "home", service: "Private 1-to-1" },
  { id: "online", title: "Online", sub: "Live, from anywhere", icon: "screen", train: "online", service: "Online 1-to-1" },
  { id: "chat", title: "Just a chat", sub: "15 minutes, free", icon: "chat", train: "unsure", service: "Free chat" },
];
const whens = ["Mornings", "Afternoons", "Evenings", "Weekends", "Any time"];
const stepIcon = { kind: "dumbbell", you: "phone" };
const stepLabel = { kind: "Choose", you: "Your details" };
const flow = ["kind", "you"];
const isEmail = (v) => v.includes("@");

// The hero's booking card: one tap, then name and contact. Everything else is optional and folded away.
export default function QuickBook() {
  const uid = useId();
  const top = useRef(null);
  const moved = useRef(false);
  const [a, setA] = useState({ kind: "", town: "", when: "", name: "", contact: "", reply: "WhatsApp" });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [delivered, setDelivered] = useState(true);
  const set = (p) => { setA((x) => ({ ...x, ...p })); setErrors({}); };

  const kind = kinds.find((k) => k.id === a.kind);
  const cur = flow[step];
  const method = isEmail(a.contact) ? "Email" : a.reply;
  const go = (n) => { moved.current = true; setStep(n); track("quickbook_step", { step: flow[n] }); };
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: true }); }, [step, status]);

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
        name: a.name, contact: a.contact, method, train: kind.train, town: a.town, coverage: a.town ? checkCoverage(a.town).status : "",
        service: kind.service, times: a.when, sourcePage: window.location.pathname, referrer: document.referrer, quick: "hero",
        campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      setDelivered(res.delivered); setStatus("done"); moved.current = true;
      track("generate_lead", { variant: "quickbook", train: kind.train });
    } catch { setStatus("error"); }
  }

  const message = `Hi Nick, I'm ${a.name || "interested in coaching"}.\nI'd like: ${kind?.service ?? "a free chat"}${a.town ? `\nLocation: ${a.town}` : ""}${a.when ? `\nBest time: ${a.when}` : ""}`;

  return (
    <div className="qb" id="book" tabIndex={-1}>
      {status !== "done" ? (<>
        <div className="qb-head">
          <div><em>Start here</em><strong>Book your free consultation</strong><span>Free · 15 minutes · no obligation</span></div>
          <span className="qb-deco" aria-hidden="true"><Icon name="dumbbell" size={72} /></span>
          <ol className="qb-stepper" aria-label={`Step ${step + 1} of ${flow.length}`}>
          {flow.map((f, i) => (
            <li key={f} data-on={i === step} data-done={i < step}><span><Icon name={i < step ? "check" : stepIcon[f]} size={18} /></span><small>{stepLabel[f]}</small></li>
          ))}
          </ol>

        </div>

        <div className="qb-step" key={cur}>
          {cur === "kind" && (<>
            <p className="qb-q" ref={top} tabIndex={-1}>1. What would you like?</p>
            <div className="qb-tiles">
              {kinds.map((k) => (
                <button key={k.id} type="button" className="qb-tile" aria-pressed={a.kind === k.id} onClick={() => { set({ kind: k.id }); go(1); }}>
                  <span className="qb-ico" data-k={k.id}><Icon name={k.icon} size={26} /></span>
                  <span className="qb-tx"><strong>{k.title}</strong><small>{k.sub}</small></span>
                  <Icon name="arrow" size={16} className="qb-arr" />
                </button>
              ))}
            </div>
          </>)}
          {cur === "you" && (
            <form onSubmit={submit} noValidate>
              <p className="qb-q" ref={top} tabIndex={-1}>Where should Nick reach you?</p>
              <input id={`${uid}-name`} className="qb-input" placeholder="First name" aria-label="First name" autoComplete="given-name" value={a.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={!!errors.name} />
              {errors.name && <p className="qb-err" role="alert">{errors.name}</p>}
              <input id={`${uid}-contact`} className="qb-input" inputMode="email" placeholder="Mobile number or email" aria-label="Mobile number or email" autoComplete="on" value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!errors.contact} />
              {errors.contact && <p className="qb-err" role="alert">{errors.contact}</p>}
              <details className="qb-more">
                <summary>Add more detail <em>optional</em></summary>
                {kind.id !== "online" && <input className="qb-input" aria-label="Town or postcode" placeholder="Town or postcode" autoComplete="postal-code" value={a.town} onChange={(e) => set({ town: e.target.value })} />}
                <div className="qb-chips" role="group" aria-label="Best time to call">{whens.map((w) => <button key={w} type="button" aria-pressed={a.when === w} onClick={() => set({ when: a.when === w ? "" : w })}>{w}</button>)}</div>
                {!isEmail(a.contact) && <div className="qb-seg" role="group" aria-label="Reply by">{["WhatsApp", "Phone"].map((m) => <button key={m} type="button" aria-pressed={a.reply === m} onClick={() => set({ reply: m })}>{m}</button>)}</div>}
              </details>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="qb-err" role="alert">Something went wrong. Please try again or <a href={waLink(message)}>WhatsApp Nick</a>.</p>}
              <button className="x-btn x-btn-primary qb-go" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> Sending</> : <>Book my free call <Icon name="arrow" size={18} /></>}</button>
              <p className="qb-fine"><Icon name="lock" size={13} /> Private. Used only to reply to you.</p>
            </form>
          )}
        </div>

        <div className="qb-foot">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)}><Icon name="back" size={14} /> Back</button> : <span />}
        </div>
      </>) : (
        <div className="qb-done">
          <span className="done-badge"><Icon name="check" size={30} /></span>
          <p className="qb-q" ref={top} tabIndex={-1}>{delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`}</p>
          <p>{delivered ? "Nick will be in touch to arrange your free call." : "The form isn't connected to Nick's inbox yet, so nothing was sent. Use WhatsApp to reach him now."}</p>
          <a className="x-btn x-btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> {delivered ? "Say hello on WhatsApp" : "Send on WhatsApp"}</a>
          <a className="qb-call" href={site.phoneHref}><Icon name="phone" size={16} /> Or call {site.phoneDisplay}</a>
        </div>
      )}
    </div>
  );
}
