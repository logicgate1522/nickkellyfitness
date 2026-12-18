"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";
import { barriers, callVia, days, feelings, mirror, programmeOptions, serviceFromHints, serviceOptions, slots, starts } from "@/lib/studio";
import CoverageMap from "./CoverageMap";
import Icon from "./Icon";

const label = (list, id, key = "label") => list.find((x) => (Array.isArray(x) ? x[0] : x.id) === id)?.[Array.isArray(list[0]) ? 1 : key] ?? "";

// The booking studio: visual, tap-first, with a live summary. Used in the dialog, /book and /contact.
export default function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", onNavigate, autoFocus = false, layout = "page" }) {
  const Heading = heading;
  const uid = useId();
  const top = useRef(null);
  const moved = useRef(false);
  const presetService = serviceFromHints({ train, service });
  const [a, setA] = useState({ service: presetService, feeling, barriers: [], town, times: [], start: "", programme: /awaken/i.test(service) ? "awaken" : /build/i.test(service) ? "build" : /transform/i.test(service) ? "transform" : "", name: "", method: "WhatsApp", contact: "", callVia: "Phone call" });
  const [step, setStep] = useState(presetService ? 1 : 0);
  const [active, setActive] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [result, setResult] = useState(null);
  const set = (patch) => { setA((x) => ({ ...x, ...patch })); setErrors({}); };

  const svc = serviceOptions.find((s) => s.id === a.service);
  const local = svc?.train === "home" || svc?.train === "unsure" || !svc;
  const flow = useMemo(() => (local ? ["service", "about", "where", "when", "you"] : ["service", "about", "when", "you"]), [local]);
  const cur = flow[Math.min(step, flow.length - 1)];
  const go = (n) => { moved.current = true; setStep(Math.max(0, Math.min(flow.length - 1, n))); track("studio_step", { step: flow[n] }); };

  useEffect(() => { if (moved.current || autoFocus) top.current?.focus({ preventScroll: !moved.current }); }, [step, status, autoFocus]);
  useEffect(() => { track("studio_open", { preset: presetService || "none" }); }, [presetService]);

  const coverage = local && a.town ? checkCoverage(a.town) : { status: "empty" };
  const trainVal = svc?.train || "unsure";
  const timesText = a.times.length ? a.times.map((t) => t.replace("-", " ")).join(", ") : "";
  const toggleTime = (key) => set({ times: a.times.includes(key) ? a.times.filter((k) => k !== key) : [...a.times, key] });
  const quick = (pick) => set({ times: days.flatMap((d) => slots.map(([s]) => `${d}-${s}`)).filter(pick) });

  const message = [
    `Hi Nick, I'm ${a.name.trim() || "interested in coaching"}.`,
    svc && `I'd like: ${svc.title}`,
    a.feeling && `Where I am: ${label(feelings, a.feeling)}`,
    a.barriers.length && `Held me back: ${a.barriers.map((b) => label(barriers, b)).join(", ")}`,
    local && a.town && `Location: ${a.town}`,
    timesText && `Times that suit: ${timesText}`,
    a.start && `Starting: ${label(starts, a.start)}`,
    a.programme && `Programme interest: ${label(programmeOptions, a.programme)}`,
    a.contact && `Reach me by ${a.method}: ${a.contact}`,
  ].filter(Boolean).join("\n");

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!a.name.trim()) err.name = "Please add your first name.";
    if (a.method === "Email" ? !/^\S+@\S+\.\S{2,}$/.test(a.contact.trim()) : !/^\+?[\d\s()-]{10,17}$/.test(a.contact.trim())) err.contact = a.method === "Email" ? "Please enter a valid email address." : "Please enter a phone number, for example 07700 123456.";
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus(); return; }
    if (new FormData(e.currentTarget).get("company")) return;
    setStatus("sending");
    const q = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        name: a.name, contact: a.contact, method: a.method, train: trainVal, town: a.town, coverage: coverage.status,
        goal: feelings.find((f) => f.id === a.feeling)?.goal || goal, sentiment: label(feelings, a.feeling), barrier: a.barriers.map((b) => label(barriers, b)).join(", "),
        service: svc?.title || service, times: timesText, start: label(starts, a.start), programme: label(programmeOptions, a.programme), callVia: a.callVia,
        sourcePage: window.location.pathname, referrer: document.referrer, campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      moved.current = true; setResult(res); setStatus("done");
      track("generate_lead", { service: a.service, train: trainVal, feeling: a.feeling, times: a.times.length });
    } catch { setStatus("error"); }
  }

  const summary = [
    ["Training", svc?.title], ["Where", local ? a.town : "Online"], ["Feeling", a.feeling && label(feelings, a.feeling)],
    ["Times", a.times.length ? `${a.times.length} slot${a.times.length > 1 ? "s" : ""} chosen` : ""], ["Starting", a.start && label(starts, a.start)],
  ];

  if (status === "done") {
    return (
      <div className={`sd sd-${layout} sd-done`}>
        <div className="sd-main">
          <span className="done-badge"><Icon name="check" size={32} /></span>
          <Heading ref={top} tabIndex={-1} className="sd-q">{result.delivered ? `Thank you, ${a.name}.` : `Nearly there, ${a.name}.`}</Heading>
          {a.feeling && <p className="sd-mirror">{mirror[a.feeling]}</p>}
          <ol className="sd-next">
            <li><span>1</span> Nick reads your request personally.</li>
            <li><span>2</span> He gets in touch by {a.method.toLowerCase()} to arrange your free 15-minute {a.callVia.toLowerCase()}.</li>
            <li><span>3</span> You decide, with no obligation.</li>
          </ol>
          {!result.delivered && <p className="notice"><strong>Preview mode:</strong> the form isn&apos;t connected to Nick&apos;s inbox yet, so nothing was sent. Use WhatsApp below to reach him now.</p>}
          <a className="x-btn x-btn-primary sd-wide" href={waLink(message)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> {result.delivered ? "Say hello on WhatsApp" : "Send my request on WhatsApp"}</a>
          <a className="sd-call" href={site.phoneHref}><Icon name="phone" size={16} /> Or call {site.phoneDisplay}</a>
        </div>
      </div>
    );
  }

  const stepNo = flow.indexOf(cur) + 1;
  const canNext = cur === "service" ? !!a.service : cur === "about" ? !!a.feeling : cur === "where" ? !!a.town.trim() : true;

  return (
    <div className={`sd sd-${layout}`}>
      <div className="sd-main">
        <div className="sd-top">
          <div className="sd-prog" role="progressbar" aria-valuemin={1} aria-valuemax={flow.length} aria-valuenow={stepNo} aria-label="Booking progress">
            {flow.map((f, i) => <i key={f} data-on={i < stepNo} />)}
          </div>
          <p><span>Step {stepNo} of {flow.length}</span> · free, no obligation · about a minute</p>
        </div>

        <div className="sd-step" key={cur}>
          {cur === "service" && (<>
            <Heading ref={top} tabIndex={-1} className="sd-q">What would you like to book?</Heading>
            <button type="button" className="sd-express" onClick={() => { go(flow.length - 1); track("studio_express"); }}><Icon name="bolt" size={16} /> In a hurry? Just leave your number, we&apos;ll sort the rest on the call.</button>
            <div className="sd-cards" role="group" aria-label="Choose what to book">
              {serviceOptions.map((s) => (
                <button key={s.id} type="button" className="sd-card" aria-pressed={a.service === s.id} onClick={() => { set({ service: s.id }); go(1); }}>
                  <span className="sd-art" data-k={s.id} aria-hidden="true"><Icon name={s.icon} size={44} /></span>
                  <span className="sd-card-b"><strong>{s.title}</strong><small>{s.sub}</small></span>
                  <span className="sd-tick" aria-hidden="true"><Icon name="check" size={16} /></span>
                </button>
              ))}
            </div>
          </>)}

          {cur === "about" && (<>
            <Heading ref={top} tabIndex={-1} className="sd-q">Where are you right now?</Heading>
            <div className="sd-feel" role="group" aria-label="How you feel about training">
              {feelings.map((f) => (
                <button key={f.id} type="button" className="sd-opt" aria-pressed={a.feeling === f.id} onClick={() => set({ feeling: f.id })}><span className="sd-ico"><Icon name={f.icon} size={20} /></span>{f.label}</button>
              ))}
            </div>
            <p className="sd-sub">What&apos;s got in the way before? <em>Pick any</em></p>
            <div className="sd-chips" role="group" aria-label="What has got in the way">
              {barriers.map(([id, text]) => <button key={id} type="button" className="sd-chip" aria-pressed={a.barriers.includes(id)} onClick={() => set({ barriers: a.barriers.includes(id) ? a.barriers.filter((b) => b !== id) : [...a.barriers, id] })}>{text}</button>)}
            </div>
            {a.feeling && <p className="sd-mirror">{mirror[a.feeling]}</p>}
          </>)}

          {cur === "where" && (<>
            <Heading ref={top} tabIndex={-1} className="sd-q">Where will you train?</Heading>
            <p className="sd-note" data-s={coverage.status} aria-live="polite">
              {coverage.status === "covered" && `${coverage.label}: Nick can come to you.`}
              {coverage.status === "likely" && `${coverage.label} looks within reach. Nick will confirm the journey.`}
              {coverage.status === "outside" && "That's outside the home-training area, but online coaching works brilliantly."}
              {coverage.status === "unsure" && "Not sure about that one. Nick will check, or you can train online."}
              {coverage.status === "empty" && "Tap your town on the map, or type it below."}
            </p>
            <CoverageMap compact active={active} onActive={setActive} selected={a.town ? a.town.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-") : ""} onSelect={(p) => set({ town: p.name })} />
            <input className="sd-input" aria-label="Town or postcode" placeholder="Or type your town or postcode" autoComplete="postal-code" value={a.town} onChange={(e) => set({ town: e.target.value })} />
          </>)}

          {cur === "when" && (<>
            <Heading ref={top} tabIndex={-1} className="sd-q">When suits you best?</Heading>
            <div className="sd-quick"><button type="button" onClick={() => quick((k) => !/Sat|Sun/.test(k))}>Weekdays</button><button type="button" onClick={() => quick((k) => /Sat|Sun/.test(k))}>Weekends</button><button type="button" onClick={() => quick(() => true)}>Any time</button><button type="button" onClick={() => set({ times: [] })}>Clear</button></div>
            <div className="sd-grid" role="group" aria-label="Preferred times">
              <span />{days.map((d) => <b key={d}>{d}</b>)}
              {slots.map(([s, name, hrs]) => (<div key={s} className="sd-row"><span><strong>{name}</strong><small>{hrs}</small></span>{days.map((d) => { const k = `${d}-${s}`; return <button key={k} type="button" aria-label={`${d} ${name}`} aria-pressed={a.times.includes(k)} onClick={() => toggleTime(k)}><Icon name="check" size={14} /></button>; })}</div>))}
            </div>
            <p className="sd-sub">When would you like to start?</p>
            <div className="sd-chips" role="group" aria-label="When to start">{starts.map(([id, t]) => <button key={id} type="button" className="sd-chip" aria-pressed={a.start === id} onClick={() => set({ start: id })}>{t}</button>)}</div>
          </>)}

          {cur === "you" && (
            <form onSubmit={submit} noValidate>
              <Heading ref={top} tabIndex={-1} className="sd-q">Last step: how should Nick reach you?</Heading>
              <div className="sd-fields">
                <div><input id={`${uid}-name`} className="sd-input" placeholder="First name" aria-label="First name" autoComplete="given-name" value={a.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={!!errors.name} />{errors.name && <p className="sd-err" role="alert">{errors.name}</p>}</div>
                <div><input id={`${uid}-contact`} className="sd-input" placeholder={a.method === "Email" ? "you@example.com" : "Mobile number"} aria-label={a.method === "Email" ? "Email address" : "Phone number"} type={a.method === "Email" ? "email" : "tel"} autoComplete={a.method === "Email" ? "email" : "tel"} value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!errors.contact} />{errors.contact && <p className="sd-err" role="alert">{errors.contact}</p>}</div>
              </div>
              <div className="sd-seg" role="group" aria-label="Contact me by">{["WhatsApp", "Phone", "Email"].map((m) => <button key={m} type="button" aria-pressed={a.method === m} onClick={() => set({ method: m, contact: (m === "Email") === (a.method === "Email") ? a.contact : "" })}>{m}</button>)}</div>
              <p className="sd-sub">Your free 15-minute call</p>
              <div className="sd-seg" role="group" aria-label="Call type">{callVia.map((m) => <button key={m} type="button" aria-pressed={a.callVia === m} onClick={() => set({ callVia: m })}>{m}</button>)}</div>
              <p className="sd-sub">Curious about a programme? <em>Optional</em></p>
              <div className="sd-chips" role="group" aria-label="Programme interest">{programmeOptions.map(([id, t, d]) => <button key={id} type="button" className="sd-chip" aria-pressed={a.programme === id} onClick={() => set({ programme: a.programme === id ? "" : id })}>{t} <small>{d}</small></button>)}</div>
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="sd-err" role="alert">Something went wrong. Please try again, or <a href={waLink(message)}>message Nick on WhatsApp</a>.</p>}
              <button className="x-btn x-btn-primary sd-wide" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> Sending</> : <>Request my free call <Icon name="arrow" size={18} /></>}</button>
              <p className="sd-fine"><Icon name="lock" size={13} /> Private. Used only to reply to you. <Link href="/privacy" onClick={onNavigate}>Privacy</Link></p>
            </form>
          )}
        </div>

        {cur !== "you" && (
          <div className="sd-foot">
            {step > 0 ? <button type="button" className="sd-back" onClick={() => go(step - 1)}><Icon name="back" size={16} /> Back</button> : <span />}
            {cur !== "service" && <button type="button" className="x-btn x-btn-primary" disabled={!canNext} onClick={() => go(step + 1)}>Continue <Icon name="arrow" size={18} /></button>}
          </div>
        )}
        {cur === "you" && step > 0 && <div className="sd-foot"><button type="button" className="sd-back" onClick={() => go(step - 1)}><Icon name="back" size={16} /> Back</button><span /></div>}
      </div>

      <aside className="sd-side" aria-label="Your request so far">
        <p className="sd-side-t">Your request</p>
        <ul>{summary.map(([k, v]) => <li key={k} data-set={!!v}><span>{k}</span><strong>{v || "Not chosen yet"}</strong></li>)}</ul>
        <div className="sd-nick"><Image src="/media/nick-cutout.webp" alt="" width={300} height={316} sizes="150px" /><p>&ldquo;I read every request myself and reply personally.&rdquo;<small>Nick Kelly</small></p></div>
      </aside>
    </div>
  );
}
