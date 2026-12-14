"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { checkCoverage } from "@/lib/areas";
import { submitLead } from "@/lib/leads";
import { site, waLink } from "@/lib/site";
import Icon from "./Icon";

const trainOptions = [
  { id: "home", icon: "home", label: "Private training at my home", hint: "Coaching at your doorstep" },
  { id: "online", icon: "screen", label: "Online personal training", hint: "One-to-one, from anywhere" },
  { id: "classes", icon: "people", label: "Online fitness classes", hint: "Register interest in future classes" },
  { id: "unsure", icon: "chat", label: "I'm not sure yet", hint: "Let's find the right option together" },
];

const goals = [
  { id: "strength", label: "Build strength" },
  { id: "mobility", label: "Improve mobility" },
  { id: "weight", label: "Manage my weight" },
  { id: "wellbeing", label: "Health & wellbeing" },
  { id: "confidence", label: "Build confidence" },
  { id: "unsure", label: "Let's talk it through" },
];

const quickTowns = ["Axminster", "Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Chard", "Exeter"];

export default function Wizard({ train = "", goal = "", town = "", service = "", heading = "h2", onNavigate, autoFocus = false }) {
  const Heading = heading;
  const id = useId();
  const headingRef = useRef(null);
  const moved = useRef(false);
  const [data, setData] = useState({ train, goal, town, name: "", method: "WhatsApp", contact: "" });
  const [step, setStep] = useState(train ? (goal ? 2 : 1) : 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);

  const set = (patch) => {
    setData((d) => ({ ...d, ...patch }));
    // Clear the error on any field the visitor has just changed.
    setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !(k in patch))));
  };
  const go = (n) => {
    moved.current = true;
    setStep(n);
  };

  // Move focus to the new question after the visitor changes step.
  useEffect(() => {
    if (moved.current || autoFocus) headingRef.current?.focus({ preventScroll: !moved.current });
  }, [step, status, autoFocus]);

  const local = data.train === "home" || data.train === "unsure";
  const coverage = local ? checkCoverage(data.town) : { status: "empty" };
  const trainLabel = trainOptions.find((o) => o.id === data.train)?.label;
  const goalLabel = goals.find((o) => o.id === data.goal)?.label;

  const message = [
    `Hi Nick, I'm ${data.name.trim() || "interested in coaching"}.`,
    trainLabel && `Interested in: ${trainLabel}`,
    goalLabel && `Main goal: ${goalLabel}`,
    local && data.town && `Location: ${data.town}`,
    service && `About: ${service}`,
    data.contact && `Best way to reach me: ${data.method} (${data.contact})`,
  ].filter(Boolean).join("\n");

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (!data.name.trim()) next.name = "Please tell me your first name.";
    if (data.method === "Email") {
      if (!/^\S+@\S+\.\S{2,}$/.test(data.contact.trim())) next.contact = "Please enter a valid email address.";
    } else if (!/^\+?[\d\s()-]{10,17}$/.test(data.contact.trim())) {
      next.contact = "Please enter a phone number, for example 07700 123456.";
    }
    if (local && !data.town.trim()) next.town = "Please choose or type your town.";
    setErrors(next);
    const first = ["town", "name", "contact"].find((k) => next[k]);
    if (first) {
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    // Honeypot: bots fill hidden fields.
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    const params = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        ...data,
        service,
        coverage: coverage.status,
        sourcePage: window.location.pathname,
        campaign: Object.fromEntries([...params].filter(([k]) => k.startsWith("utm_"))),
        referrer: document.referrer,
      });
      moved.current = true;
      setResult(res);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="wizard wizard-done">
        <span className="done-badge"><Icon name="check" size={30} /></span>
        <Heading ref={headingRef} tabIndex={-1} className="wizard-title">
          {result.delivered ? `Thank you, ${data.name}.` : `Nearly there, ${data.name}.`}
        </Heading>
        {result.delivered ? (
          <p>Your enquiry has been sent. Nick will be in touch by {data.method.toLowerCase()}.</p>
        ) : (
          <p className="notice">
            <strong>Preview mode:</strong> this form isn&apos;t connected yet, so nothing has been sent. To reach Nick now, send your answers on WhatsApp or give him a call.
          </p>
        )}
        <a className="btn btn-whatsapp btn-block" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" /> Send my answers on WhatsApp
        </a>
        <a className="btn btn-ghost btn-block" href={site.phoneHref}><Icon name="phone" /> Call {site.phoneDisplay}</a>
        <Slots />
      </div>
    );
  }

  return (
    <div className="wizard">
      <div className="wizard-top">
        {step > 0 ? (
          <button type="button" className="wizard-back" onClick={() => go(step - 1)}>
            <Icon name="back" size={16} /> Back
          </button>
        ) : (
          <span className="wizard-kicker">Free · No obligation</span>
        )}
        <span className="wizard-count">Step {step + 1} of 3</span>
      </div>
      <div className="wizard-progress" role="progressbar" aria-label="Enquiry progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1}>
        <span style={{ transform: `scaleX(${(step + 1) / 3})` }} />
      </div>

      <div className="wizard-step" key={step}>
        {step === 0 && (
          <>
            <Heading ref={headingRef} tabIndex={-1} className="wizard-title">How would you like to train?</Heading>
            <div className="choice-list">
              {trainOptions.map((o) => (
                <button key={o.id} type="button" className="choice" aria-pressed={data.train === o.id} onClick={() => { set({ train: o.id }); go(data.goal && !train ? 2 : 1); }}>
                  <span className="choice-icon"><Icon name={o.icon} /></span>
                  <span><strong>{o.label}</strong><small>{o.hint}</small></span>
                  <Icon name="arrow" size={18} className="choice-arrow" />
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <Heading ref={headingRef} tabIndex={-1} className="wizard-title">What would you like to achieve?</Heading>
            <div className="choice-grid">
              {goals.map((o) => (
                <button key={o.id} type="button" className="choice choice-sm" aria-pressed={data.goal === o.id} onClick={() => { set({ goal: o.id }); go(2); }}>
                  <strong>{o.label}</strong>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <form onSubmit={submit} noValidate>
            <Heading ref={headingRef} tabIndex={-1} className="wizard-title">
              {data.train === "classes" ? "Where should I send class news?" : "How can I reach you?"}
            </Heading>

            {local && (
              <fieldset className="field">
                <legend>Your town or postcode</legend>
                <div className="chips">
                  {quickTowns.map((t) => (
                    <button key={t} type="button" className="chip" aria-pressed={data.town === t} onClick={() => set({ town: t })}>{t}</button>
                  ))}
                </div>
                <input id={`${id}-town`} aria-label="Town or postcode" value={data.town} onChange={(e) => set({ town: e.target.value })} placeholder="Or type it, e.g. Colyton or EX13" autoComplete="postal-code" aria-invalid={!!errors.town} />
                {errors.town && <p className="field-error">{errors.town}</p>}
                <p className="coverage-note" data-status={coverage.status} aria-live="polite">
                  {coverage.status === "covered" && `Good news: ${coverage.label} is in the home-training area.`}
                  {coverage.status === "likely" && `${coverage.label} looks within reach. I'll confirm travel time with you.`}
                  {coverage.status === "outside" && "Although you're outside my regular home-training area, I'd still love to help you achieve your goals through personalised online coaching."}
                  {coverage.status === "unsure" && "I'm not certain about that one. Send it anyway and I'll check the journey, or we can train online."}
                </p>
              </fieldset>
            )}

            <div className="field">
              <label htmlFor={`${id}-name`}>First name</label>
              <input id={`${id}-name`} value={data.name} onChange={(e) => set({ name: e.target.value })} autoComplete="given-name" aria-invalid={!!errors.name} />
              {errors.name && <p className="field-error" role="alert">{errors.name}</p>}
            </div>

            <fieldset className="field">
              <legend>Contact me by</legend>
              <div className="segmented">
                {["WhatsApp", "Phone", "Email"].map((m) => (
                  <button key={m} type="button" aria-pressed={data.method === m} onClick={() => { set({ method: m, contact: (m === "Email") === (data.method === "Email") ? data.contact : "" }); setErrors({}); }}>{m}</button>
                ))}
              </div>
              <input
                id={`${id}-contact`}
                aria-label={data.method === "Email" ? "Email address" : "Phone number"}
                type={data.method === "Email" ? "email" : "tel"}
                autoComplete={data.method === "Email" ? "email" : "tel"}
                placeholder={data.method === "Email" ? "you@example.com" : "Your number"}
                value={data.contact}
                onChange={(e) => set({ contact: e.target.value })}
                aria-invalid={!!errors.contact}
              />
              {errors.contact && <p className="field-error" role="alert">{errors.contact}</p>}
            </fieldset>

            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

            {status === "error" && (
              <p className="field-error" role="alert">
                Something went wrong. Please try again, or <a href={waLink(message)}>message Nick on WhatsApp</a>.
              </p>
            )}
            <button className="btn btn-primary btn-block" disabled={status === "sending"}>
              {status === "sending" ? <><span className="spinner" /> One moment</> : <>{data.train === "classes" ? "Register my interest" : "Request my free call"} <Icon name="arrow" /></>}
            </button>
            <p className="wizard-small">
              <Icon name="lock" size={14} /> Used only to reply to you. <Link href="/privacy" onClick={onNavigate}>Privacy</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

// Booking interface preview. Sample times only: nothing is reserved.
function Slots() {
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState("");
  const days = [["Tue", ["10:00", "12:30", "17:00"]], ["Wed", ["09:00", "15:30"]], ["Thu", []]];
  if (!open) {
    return (
      <button type="button" className="text-link" onClick={() => setOpen(true)}>
        <Icon name="calendar" size={16} /> Preview optional call booking
      </button>
    );
  }
  return (
    <div className="slots">
      <p><strong>Sample times</strong> (demonstration only, not live availability)</p>
      {days.map(([day, times]) => (
        <div key={day} className="slot-row">
          <span>{day}</span>
          {times.length ? times.map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={slot === `${day} ${t}`} onClick={() => setSlot(`${day} ${t}`)}>{t}</button>
          )) : <em>No times available</em>}
        </div>
      ))}
      {slot && <p className="notice" role="status">{slot} selected. In the live version this would be confirmed here; nothing has been booked.</p>}
    </div>
  );
}
