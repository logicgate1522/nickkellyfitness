"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useEnquire } from "../Enquiry";
import Icon from "../Icon";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";

const kinds = [
  { id: "home", title: "At my home", sub: "Nick comes to you", icon: "home", train: "home", service: "Private 1-to-1" },
  { id: "online", title: "Online", sub: "Live, from anywhere", icon: "screen", train: "online", service: "Online 1-to-1" },
  { id: "chat", title: "Just a chat", sub: "15 minutes, free", icon: "chat", train: "unsure", service: "Free chat" },
];
const towns = ["Axminster", "Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Chard", "Exeter"];
const stepIcon = { kind: "dumbbell", where: "pin", when: "calendar", you: "phone" };
const stepLabel = { kind: "Choose", where: "Where", when: "When", you: "You" };
const whens = ["Mornings", "Afternoons", "Evenings", "Weekends", "Any time"];

// The hero's booking card: tap what you want, where, when, then your number. Four taps and a number.
export default function QuickBook() {
  const uid = useId();
  const open = useEnquire();
  const top = useRef(null);
  const moved = useRef(false);
  const [a, setA] = useState({ kind: "", town: "", when: [], name: "", contact: "", method: "WhatsApp" });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [delivered, setDelivered] = useState(true);
  const set = (p) => { setA((x) => ({ ...x, ...p })); setErrors({}); };

  const kind = kinds.find((k) => k.id === a.kind);
  const flow = kind && kind.id !== "home" ? ["kind", "when", "you"] : ["kind", "where", "when", "you"];
  const cur = flow[step];
  const go = (n) => { moved.current = true; setStep(n); track("quickbook_step", { step: flow[n] }); };
  useEffect(() => { if (moved.current) top.current?.focus({ preventScroll: true }); }, [step, status]);

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!a.name.trim()) err.name = "Please add your first name.";
    if (!/^\+?[\d\s()-]{10,17}$/.test(a.contact.trim())) err.contact = "Please enter a phone number, e.g. 07700 123456.";
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus(); return; }
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        name: a.name, contact: a.contact, method: a.method, train: kind.train, town: a.town, coverage: a.town ? checkCoverage(a.town).status : "",
        service: kind.service, times: a.when.join(", "), sourcePage: window.location.pathname, referrer: document.referrer, quick: "hero",
        campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      setDelivered(res.delivered); setStatus("done"); moved.current = true;
      track("generate_lead", { variant: "quickbook", train: kind.train });
    } catch { setStatus("error"); }
  }

  const message = `Hi Nick, I'm ${a.name || "interested in coaching"}.\nI'd like: ${kind?.service ?? "a free chat"}${a.town ? `\nLocation: ${a.town}` : ""}${a.when.length ? `\nBest times: ${a.when.join(", ")}` : ""}`;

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
          {cur === "where" && (<>
            <p className="qb-q" ref={top} tabIndex={-1}>Where are you based?</p>
            <div className="qb-chips">
              {towns.map((t) => <button key={t} type="button" aria-pressed={a.town === t} onClick={() => { set({ town: t }); go(step + 1); }}>{t}</button>)}
              <button type="button" aria-pressed={a.town === "Elsewhere"} onClick={() => { set({ town: "Elsewhere" }); go(step + 1); }}>Somewhere else</button>
            </div>
            <input className="qb-input" aria-label="Or type your town or postcode" placeholder="Or type your town or postcode" autoComplete="postal-code" value={towns.includes(a.town) || a.town === "Elsewhere" ? "" : a.town} onChange={(e) => set({ town: e.target.value })} />
            {a.town && !towns.includes(a.town) && a.town !== "Elsewhere" && <button type="button" className="x-btn x-btn-primary qb-go" onClick={() => go(step + 1)}>Continue <Icon name="arrow" size={18} /></button>}
          </>)}
          {cur === "when" && (<>
            <p className="qb-q" ref={top} tabIndex={-1}>When suits you?</p>
            <div className="qb-chips">
              {whens.map((w) => <button key={w} type="button" aria-pressed={a.when.includes(w)} onClick={() => set({ when: a.when.includes(w) ? a.when.filter((x) => x !== w) : [...a.when, w] })}>{w}</button>)}
            </div>
            <button type="button" className="x-btn x-btn-primary qb-go" onClick={() => go(step + 1)}>{a.when.length ? "Continue" : "Skip"} <Icon name="arrow" size={18} /></button>
          </>)}
          {cur === "you" && (
            <form onSubmit={submit} noValidate>
              <p className="qb-q" ref={top} tabIndex={-1}>Where should Nick reach you?</p>
              <input id={`${uid}-name`} className="qb-input" placeholder="First name" aria-label="First name" autoComplete="given-name" value={a.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={!!errors.name} />
              {errors.name && <p className="qb-err" role="alert">{errors.name}</p>}
              <input id={`${uid}-contact`} className="qb-input" type="tel" placeholder="Mobile number" aria-label="Mobile number" autoComplete="tel" value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!errors.contact} />
              {errors.contact && <p className="qb-err" role="alert">{errors.contact}</p>}
              <div className="qb-seg" role="group" aria-label="Contact me on">{["WhatsApp", "Phone"].map((m) => <button key={m} type="button" aria-pressed={a.method === m} onClick={() => set({ method: m })}>{m}</button>)}</div>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="qb-err" role="alert">Something went wrong. Please try again or <a href={waLink(message)}>WhatsApp Nick</a>.</p>}
              <button className="x-btn x-btn-primary qb-go" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> Sending</> : <>Book my free call <Icon name="arrow" size={18} /></>}</button>
              <p className="qb-fine"><Icon name="lock" size={13} /> Private. Used only to reply to you.</p>
            </form>
          )}
        </div>

        <div className="qb-foot">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)}><Icon name="back" size={14} /> Back</button> : <span />}
          <button type="button" onClick={() => open({ train: kind?.train, town: a.town, service: kind?.service })}>More options: times, programmes <Icon name="arrow" size={14} /></button>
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
