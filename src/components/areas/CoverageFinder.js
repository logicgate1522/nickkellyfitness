"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { checkCoverage, places, towns, areaPath } from "@/lib/areas";
import { HUB, HUB_XY, boundsOf, coastLine, miles, proj, seaPath } from "@/lib/geo";
import { submitLead, track } from "@/lib/leads";
import { site, waLink } from "@/lib/site";

const find = (slug) => places.find((p) => p.slug === slug);
const popular = ["axminster", "honiton", "seaton", "sidmouth", "lyme-regis", "bridport"].map(find);
const labelled = ["axminster", "honiton", "sidmouth", "lyme-regis", "bridport", "chard", "exmouth", "dorchester"];
const b = boundsOf(places);
const box = { x: b.x0 - 80, y: b.y0 - 60, w: b.x1 - b.x0 + 160, h: b.y1 - b.y0 + 120 };
// A gentle arc from Axminster to the chosen place.
const route = ([x, y]) => { const [a, c] = HUB_XY; return `M${a} ${c}Q${(a + x) / 2 - (y - c) * 0.22} ${(c + y) / 2 + (x - a) * 0.22} ${x} ${y}`; };
const distance = (p) => Math.max(1, Math.round(miles(HUB, p)));
const steps = ["Find your town", "See the answer", "Get a free call"];

// One job, three steps: say where you are, get a plain answer, leave a number.
export default function CoverageFinder() {
  const [q, setQ] = useState("");
  const [pick, setPick] = useState(null); // { status, label, place? }
  const [hi, setHi] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");
  const [state, setState] = useState("idle");
  const [delivered, setDelivered] = useState(true);
  const answer = useRef(null);
  // Until someone chooses, the map shows examples so it is obvious what it does.
  const { ref: mapRef, step: tick } = useAutoStep(popular.length - 1, 2400);

  const ql = q.trim().toLowerCase();
  const matches = useMemo(() => (ql ? [...places.filter((p) => p.name.toLowerCase().startsWith(ql)), ...places.filter((p) => !p.name.toLowerCase().startsWith(ql) && p.name.toLowerCase().includes(ql))].slice(0, 5) : []), [ql]);

  const choose = (place) => { setPick({ status: "covered", label: place.name, place }); setQ(""); setError(""); if (state === "done") setState("idle"); track("area_check", { town: place.name }); };
  const check = (e) => {
    e.preventDefault();
    if (matches.length) return choose(matches[Math.min(hi, matches.length - 1)]);
    const res = checkCoverage(q);
    if (res.status === "empty") return setError("Type your town, village or postcode.");
    setError(""); setPick(res); setQ("");
  };
  useEffect(() => { if (pick) answer.current?.focus({ preventScroll: true }); }, [pick]);

  const shown = pick ? pick.place : popular[1 + (tick % (popular.length - 1))];
  const at = shown && proj(shown);
  const online = pick?.status === "outside";
  const stage = state === "done" ? 3 : pick ? 2 : 1;
  const message = `Hi Nick, I'm ${form.name.trim() || "interested in training"}. I'm in ${pick?.label}${online ? " and would like to ask about online coaching." : " and would like to arrange a free call."}`;

  async function send(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError("Please add your first name.");
    if (!/^\+?[\d\s()-]{10,17}$/.test(form.phone.trim())) return setError("Please enter a phone number, for example 07700 123456.");
    if (new FormData(e.currentTarget).get("company")) return;
    setError(""); setState("sending");
    try {
      const res = await submitLead({ name: form.name, contact: form.phone, method: "Phone", train: online ? "online" : "home", town: pick.label, coverage: pick.status, sourcePage: window.location.pathname, referrer: document.referrer });
      setDelivered(res.delivered); setState("done");
      track("generate_lead", { train: online ? "online" : "home" });
    } catch { setState("idle"); setError("That didn't send. Please try again, or use WhatsApp below."); }
  }

  return (
    <div className="cf" data-a="up">
      <div className="cf-flow">
        <ol className="cf-steps" aria-label="Progress">
          {steps.map((s, i) => <li key={s} data-on={i + 1 === stage || undefined} data-done={i + 1 < stage || undefined} aria-current={i + 1 === stage ? "step" : undefined}><span>{i + 1 < stage ? <Icon name="check" size={16} /> : i + 1}</span>{s}</li>)}
        </ol>

        {!pick && (
          <div className="cf-pane" key="find">
            <h3>Where do you live?</h3>
            <form onSubmit={check} noValidate>
              <label className="cf-search">
                <Icon name="pin" size={22} />
                <input value={q} onChange={(e) => { setQ(e.target.value); setHi(0); setError(""); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, matches.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); } }} placeholder="Town, village or postcode" aria-label="Town, village or postcode" autoComplete="off" />
                <button className="x-btn x-btn-primary">Check <Icon name="arrow" size={18} /></button>
              </label>
              {matches.length > 0 && <ul className="cf-suggest">{matches.map((p, i) => <li key={p.slug}><button type="button" data-hi={i === hi || undefined} onClick={() => choose(p)}><b>{p.name}</b><small>about {distance(p)} miles</small></button></li>)}</ul>}
              {error && <p className="cf-err" role="alert">{error}</p>}
            </form>
            <p className="cf-or">Or tap one</p>
            <ul className="cf-chips">{popular.map((p, i) => <li key={p.slug} style={{ "--i": i }}><button type="button" onClick={() => choose(p)}>{p.name}</button></li>)}</ul>
          </div>
        )}

        {pick && state !== "done" && (
          <div className="cf-pane" key={pick.label}>
            <div className="cf-answer" data-s={pick.status} ref={answer} tabIndex={-1} aria-live="polite">
              <span className="cf-mark"><Icon name={pick.status === "covered" || pick.status === "likely" ? "check" : "globe"} size={28} /></span>
              <div>
                <h3>{pick.status === "covered" ? `Yes, Nick comes to ${pick.label}.` : pick.status === "likely" ? `${pick.label} looks within reach.` : online ? `${pick.label}? Train online.` : "Let Nick check that one."}</h3>
                <p>{pick.place ? (pick.place.slug === "axminster" ? "This is home base." : `About ${distance(pick.place)} miles from Axminster.`) : online ? "It's outside the home-training area, but online coaching reaches you." : "Leave your number and he'll confirm the journey."}</p>
              </div>
            </div>
            <form className="cf-form" onSubmit={send} noValidate>
              <input placeholder="First name" aria-label="First name" autoComplete="given-name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(""); }} />
              <input placeholder="Mobile number" aria-label="Phone number" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => { setForm({ ...form, phone: e.target.value }); setError(""); }} />
              <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {error && <p className="cf-err" role="alert">{error}</p>}
              <button className="x-btn x-btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending" : <>Request my free call <Icon name="arrow" size={18} /></>}</button>
            </form>
            <div className="cf-foot">
              <button type="button" onClick={() => { setPick(null); setError(""); }}><Icon name="back" size={16} /> Change town</button>
              {pick.place && towns[pick.place.slug] && <Link href={areaPath(pick.place.slug)}>{pick.label} guide <Icon name="arrow" size={16} /></Link>}
              <Link href="/privacy">Privacy</Link>
            </div>
          </div>
        )}

        {state === "done" && (
          <div className="cf-pane cf-done" key="done" aria-live="polite">
            <span className="cf-mark"><Icon name="check" size={34} /></span>
            <h3>{delivered ? `Thank you, ${form.name}.` : `Nearly there, ${form.name}.`}</h3>
            <p>{delivered ? "Nick will ring you to arrange your free 15-minute call." : "This form isn't connected to Nick's inbox yet, so nothing was sent. Send it on WhatsApp instead."}</p>
            <a className="x-btn x-btn-primary" href={waLink(message)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> {delivered ? "Say hello on WhatsApp" : "Send on WhatsApp"}</a>
          </div>
        )}

        <p className="cf-alt">Prefer to talk? <a href={site.phoneHref}><Icon name="phone" size={15} /> {site.phoneDisplay}</a></p>
      </div>

      <div className="cf-map" ref={mapRef} data-picked={!!pick || undefined}>
        <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} preserveAspectRatio="xMidYMid meet" role="group" aria-label="Map of the area around Axminster. Tap a town to check it.">
          <rect x={box.x - 800} y={box.y - 800} width={box.w + 1600} height={box.h + 1600} className="cf-land" />
          <path d={seaPath} className="cf-sea" />
          <path d={coastLine} className="cf-shore" />
          {[0, 1, 2].map((i) => <circle key={i} className="cf-wave" cx={HUB_XY[0]} cy={HUB_XY[1]} r="360" style={{ "--i": i }} />)}
          {places.map((p) => { const [x, y] = proj(p); return <circle key={p.slug} className="cf-dot" data-town={!!towns[p.slug] || undefined} cx={x} cy={y} r={towns[p.slug] ? 9 : 5} onClick={() => choose(p)} />; })}
          {at && shown.slug !== "axminster" && <path key={shown.slug} className="cf-route" d={route(at)} pathLength="100" />}
          {labelled.map((slug) => { const p = find(slug); const [x, y] = proj(p); return (
            <g key={slug} className="cf-town" data-on={shown?.slug === slug || undefined} onClick={() => choose(p)} role="button" tabIndex={0} aria-label={`Check ${p.name}`} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(p))}>
              <circle cx={x} cy={y} r="30" className="cf-hit" />
              <text x={x} y={slug === "lyme-regis" || (shown?.slug === slug && slug !== "axminster") ? y + 42 : y - 20}>{p.name}</text>
            </g>
          ); })}
          <circle cx={HUB_XY[0]} cy={HUB_XY[1]} r="15" className="cf-hub" />
          {at && (
            <g key={`pin-${shown.slug}`} transform={`translate(${at[0]} ${at[1]})`}>
              <circle className="cf-ping" r="22" />
              <path className="cf-pin" d="M0 0C-18-20-24-30-24-42a24 24 0 0 1 48 0C24-30 18-20 0 0Z" />
              <circle cy="-42" r="8" className="cf-eye" />
            </g>
          )}
        </svg>
        <p className="cf-hint">{pick ? <>Showing <b>{pick.label}</b></> : <><i /> Tap a town on the map</>}</p>
      </div>
    </div>
  );
}
