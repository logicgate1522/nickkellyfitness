"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { checkCoverage, major, places, towns, areaPath } from "@/lib/areas";
import { HUB, HUB_XY, boundsOf, coastLine, miles, proj, seaPath } from "@/lib/geo";
import { useCms } from "@/components/cms/useCms";
import { CALLBACK_BLOCK, CALLBACK_FORM, callbackDefaults as defaults } from "@/lib/blocks/callback";
import { submitForm } from "@/lib/forms";
import { useSiteContact } from "../SiteContact";
import { verificationRun } from "@/lib/track";

const find = (slug) => places.find((p) => p.slug === slug);
const popular = ["axminster", "honiton", "seaton", "sidmouth", "lyme-regis", "bridport"].map(find);
const labelled = ["axminster", "honiton", "sidmouth", "lyme-regis", "bridport", "chard", "exmouth", "dorchester"];
const b = boundsOf(places);
const box = { x: b.x0 - 80, y: b.y0 - 60, w: b.x1 - b.x0 + 160, h: b.y1 - b.y0 + 120 };
// A gentle arc from Axminster to the chosen place.
const route = ([x, y]) => { const [a, c] = HUB_XY; return `M${a} ${c}Q${(a + x) / 2 - (y - c) * 0.22} ${(c + y) / 2 + (x - a) * 0.22} ${x} ${y}`; };
const distance = (p) => Math.max(1, Math.round(miles(HUB, p)));

export default function CoverageFinder() {
  const { data, hidden, E, editButton } = useCms(CALLBACK_BLOCK, defaults, { label: "Area checker and call-back form" });
  const contactChannels = useSiteContact();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [pick, setPick] = useState(null); // { status, label, place? }
  const [hi, setHi] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");
  const [state, setState] = useState("idle");
  const answer = useRef(null);
  // Until someone chooses, the map shows examples so it is obvious what it does.
  const { ref: mapRef, step: tick } = useAutoStep(popular.length - 1, 2400);

  const ql = q.trim().toLowerCase();
  const matches = useMemo(() => (ql ? [...places.filter((p) => p.name.toLowerCase().startsWith(ql)), ...places.filter((p) => !p.name.toLowerCase().startsWith(ql) && p.name.toLowerCase().includes(ql))].slice(0, 5) : []), [ql]);

  const choose = (place) => { setPick({ status: "covered", label: place.name, place }); setQ(""); setError(""); if (state === "done") setState("idle"); };
  const check = (e) => {
    e.preventDefault();
    if (matches.length) return choose(matches[Math.min(hi, matches.length - 1)]);
    const res = checkCoverage(q);
    if (res.status === "empty") return setError(data.errEmpty);
    setError(""); setPick(res); setQ("");
  };
  useEffect(() => { if (pick) answer.current?.focus({ preventScroll: true }); }, [pick]);
  // Multi-step form (§P4): the gates and the tracking checks (?cms-form / ?cms-verify) get the call-back form at once.
  useEffect(() => {
    if (verificationRun()) setPick({ status: "covered", label: popular[0].name, place: popular[0] });
  }, []);

  const shown = pick ? pick.place : popular[1 + (tick % (popular.length - 1))];
  const at = shown && proj(shown);
  const online = pick?.status === "outside";
  const stage = state === "done" ? 3 : pick ? 2 : 1;

  async function send(e) {
    e.preventDefault();
    if (!form.name.trim()) return setError(data.errName);
    if (!/^\+?[\d\s()-]{10,17}$/.test(form.phone.trim())) return setError(data.errPhone);
    const honeypot = data.honeypotField || "company";
    setError(""); setState("sending");
    const res = await submitForm(CALLBACK_FORM, {
      name: form.name.trim(), phone: form.phone.trim(), town: pick.label, coverage: pick.status, train: online ? "online" : "home",
      [honeypot]: new FormData(e.currentTarget).get(honeypot) || "",
    }, { honeypotField: honeypot });
    if (!res.ok) {
      setState("idle");
      setError(res.errors?.name || res.errors?.phone || `${data.errSend}${contactChannels.email ? ` ${contactChannels.email}` : ""}.`);
      return;
    }
    setState("done");
    router.push(`/book/thank-you?${new URLSearchParams({ name: form.name, method: "phone", ...(res.eventId && { event: res.eventId }), form: "callback" })}`);
  }

  if (hidden) return null;

  return (
    <div className="cf" data-a="up">
      {editButton}
      <span hidden data-cms-form-declared={CALLBACK_FORM} />
      <div className="cf-flow">
        <ol className="cf-steps" aria-label="Progress">
          {data.steps.map((s, i) => <li key={i} data-on={i + 1 === stage || undefined} data-done={i + 1 < stage || undefined} aria-current={i + 1 === stage ? "step" : undefined}><span>{i + 1 < stage ? <Icon name="check" size={16} /> : i + 1}</span><E.Text path={`steps.${i}`} /><E.Item path="steps" index={i} /></li>)}
          <E.Add path="steps" label="Add step" />
        </ol>

        {!pick && (
          <div className="cf-pane" key="find">
            <h3><E.Text path="findTitle" /></h3>
            <form onSubmit={check} noValidate data-cms-form="coverage-check">
              <label className="cf-search">
                <Icon name="pin" size={22} />
                <input value={q} onChange={(e) => { setQ(e.target.value); setHi(0); setError(""); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, matches.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); } }} placeholder={data.searchPlaceholder} aria-label={data.searchPlaceholder} autoComplete="off" />
                <button className="x-btn x-btn-primary"><E.Text path="check" /> <Icon name="arrow" size={18} /></button>
              </label>
              {matches.length > 0 && <ul className="cf-suggest">{matches.map((p, i) => <li key={p.slug}><button type="button" data-hi={i === hi || undefined} onClick={() => choose(p)}><b>{p.name}</b><small><E.Text path="about" /> {distance(p)} <E.Text path="miles" /></small></button></li>)}</ul>}
              {error && <p className="cf-err" role="alert">{error}</p>}
            </form>
            <p className="cf-or"><E.Text path="orTap" /></p>
            <ul className="cf-chips">{popular.map((p, i) => <li key={p.slug} style={{ "--i": i }}><button type="button" onClick={() => choose(p)}>{p.name}</button></li>)}</ul>
          </div>
        )}

        {pick && state !== "done" && (
          <div className="cf-pane" key={pick.label}>
            <div className="cf-answer" data-s={pick.status} ref={answer} tabIndex={-1} aria-live="polite">
              <span className="cf-mark"><Icon name={pick.status === "covered" || pick.status === "likely" ? "check" : "globe"} size={28} /></span>
              <div>
                <h3>{pick.status === "covered" ? <><E.Text path="yesA" /> {pick.label}.</> : pick.status === "likely" ? <>{pick.label}<E.Text path="likely" /></> : online ? <>{pick.label}<E.Text path="online" /></> : <E.Text path="unsure" />}</h3>
                <p>{pick.place ? (pick.place.slug === "axminster" ? <E.Text path="homeBase" /> : <><E.Text path="aboutA" /> {distance(pick.place)} <E.Text path="milesFrom" /></>) : online ? <E.Text path="onlineText" /> : <E.Text path="unsureText" />}</p>
              </div>
            </div>
            <form className="cf-form" onSubmit={send} noValidate data-cms-form="callback">
              <input name="name" placeholder={data.namePlaceholder} aria-label={data.fields[0]?.label || data.namePlaceholder} autoComplete="given-name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(""); }} />
              <input name="phone" placeholder={data.phonePlaceholder} aria-label={data.fields[1]?.label || data.phonePlaceholder} type="tel" autoComplete="tel" value={form.phone} onChange={(e) => { setForm({ ...form, phone: e.target.value }); setError(""); }} />
              <input type="text" name={data.honeypotField || "company"} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {error && <p className="cf-err" role="alert">{error}</p>}
              <button type="submit" className="x-btn x-btn-primary" disabled={state === "sending"}>{state === "sending" ? <E.Text path="sending" /> : <><E.Text path="submit" /> <Icon name="arrow" size={18} /></>}</button>
            </form>
            <div className="cf-foot">
              <button type="button" onClick={() => { setPick(null); setError(""); }}><Icon name="back" size={16} /> <E.Text path="changeTown" /></button>
              {pick.place && towns[pick.place.slug] && <Link href={areaPath(pick.place.slug)}>{pick.label} <E.Text path="guide" /> <Icon name="arrow" size={16} /></Link>}
              <Link href="/privacy"><E.Text path="privacy" /></Link>
            </div>
          </div>
        )}

        {state === "done" && (
          <div className="cf-pane cf-done" key="done" aria-live="polite">
            <span className="cf-mark"><Icon name="check" size={34} /></span>
            <h3><E.Text path="thanks" />{`, ${form.name}.`}</h3>
            <p><E.Text path="ring" /></p>
          </div>
        )}
      </div>

      <div className="cf-map" ref={mapRef} data-picked={!!pick || undefined}>
        <svg viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`} preserveAspectRatio="xMidYMid meet" role="group" aria-label="Map of the area around Axminster. Tap a town to check it.">
          <rect x={box.x - 800} y={box.y - 800} width={box.w + 1600} height={box.h + 1600} className="cf-land" />
          <path d={seaPath} className="cf-sea" />
          <path d={coastLine} className="cf-shore" />
          {[0, 1, 2].map((n, i) => <circle key={i} className="cf-wave" cx={HUB_XY[0]} cy={HUB_XY[1]} r="360" style={{ "--i": i }} />)}
          {places.filter((p) => major.includes(p.slug)).map((p) => { const [x, y] = proj(p); return <circle key={p.slug} className="cf-dot" data-town={!!towns[p.slug] || undefined} cx={x} cy={y} r={towns[p.slug] ? 9 : 5} onClick={() => choose(p)} />; })}
          {at && shown.slug !== "axminster" && <path key={shown.slug} className="cf-route" d={route(at)} pathLength="100" />}
          {labelled.map((slug, k) => { const p = find(slug); const [x, y] = proj(p); return (
            <g key={k} className="cf-town" data-on={shown?.slug === slug || undefined} onClick={() => choose(p)} role="button" tabIndex={0} aria-label={`Check ${p.name}`} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(p))}>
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
        <p className="cf-hint">{pick ? <><E.Text path="showing" /> <b>{pick.label}</b></> : <><i /> <E.Text path="tapMap" /></>}</p>
      </div>
    </div>
  );
}
