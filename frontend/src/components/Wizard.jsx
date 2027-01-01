"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { useCms } from "@/components/cms/useCms";
import { checkCoverage } from "@/lib/areas";
import { ENQUIRY_BLOCK, ENQUIRY_FORM, enquiryDefaults as defaults } from "@/lib/blocks/enquiry";
import { TESTIMONIALS, testimonialsDefaults } from "@/lib/blocks/testimonials";
import { submitForm } from "@/lib/forms";
import { useSharedBlock } from "@/lib/sharedBlock";
import { useVisitorFirst } from "@/lib/visitorFirst";
import { feelings, programmeOptions, serviceFromHints, serviceOptions } from "@/lib/studio";
import Icon from "./Icon";
import { useSiteContact } from "./SiteContact";
import { verificationRun } from "@/lib/track";

// Icon per step-1 choice, by its id (the words are the block's).
const CHOICE_ICON = { "1to1": "home", partner: "people", group: "people", online: "screen" };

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
      <path d="M0 0v30h60V0z" fill="#080808" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath={`url(#${id})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

// Booking in two steps: what you want (one tap), then how to reach you. Used on /book, /contact and at the foot of
// every other page (one instance per page). `heading` is the element of each step's question ("div" in the footer,
// which has no headings, R29).
// Multi-step form (§P4): with ?cms-form or ?cms-verify in the address (the gates and tracking checks), the form step
// mounts straight away, with the email field.
export default function Wizard({ train = "", goal = "", town = "", service = "", feeling = "", heading = "h2", headingClass = "", onNavigate, autoFocus = false, layout = "page", onProgress }) {
  // In the footer it streams in after the page and hydrates late: visitor markup first (lib/visitorFirst.jsx).
  const live = useCms(ENQUIRY_BLOCK, defaults, { label: "Enquiry form (site-wide)", shared: true });
  const { data, hidden, E, editButton } = useVisitorFirst(ENQUIRY_BLOCK, defaults, live);
  const stories = useSharedBlock(TESTIMONIALS, testimonialsDefaults);
  const contactChannels = useSiteContact();
  const Heading = heading;
  const uid = useId();
  const router = useRouter();
  const top = useRef(null);
  const moved = useRef(false);
  const preset = serviceFromHints({ train, service });
  const programme = /awaken/i.test(service) ? "awaken" : /build/i.test(service) ? "build" : /transform/i.test(service) ? "transform" : "";
  const [a, setA] = useState({ service: preset, feeling: feelings.some((f) => f.id === feeling) ? feeling : "", town, time: "", name: "", reply: "Phone", contact: "", byEmail: false, found: "", message: "" });
  const [step, setStep] = useState(preset ? 1 : 0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (patch) => { setA((x) => ({ ...x, ...patch })); setErrors({}); };

  // The gates and the tracking checks open the form step directly.
  useEffect(() => {
    if (verificationRun()) { setStep(1); setA((x) => ({ ...x, byEmail: true })); }
  }, []);

  const fieldIndex = (name) => data.fields.findIndex((f) => f.name === name);
  const fieldOf = (name) => data.fields[fieldIndex(name)] || { label: "", options: [] };
  const label = (name) => <E.Text path={`fields.${fieldIndex(name)}.label`} />;
  const svc = serviceOptions.find((s) => s.id === a.service);
  const choice = data.choices.find((c) => c.id === a.service);
  const trainVal = svc?.train || "unsure";
  const local = trainVal === "home" || trainVal === "unsure";
  const coverage = local && a.town ? checkCoverage(a.town) : { status: "empty" };
  const feel = feelings.find((f) => f.id === a.feeling);
  const mirrorIndex = data.mirror.findIndex((m) => m.id === a.feeling);
  const plan = programmeOptions.find((p) => p[0] === programme)?.[1] ?? "";
  const done = status === "done";
  const stage = done ? 2 : step;
  const method = a.byEmail ? "Email" : a.reply;
  const contact = a.byEmail ? a.contact.trim() : phoneFrom(a.contact);
  const voice = stories.items.find((t) => t.name === "Simon");

  useEffect(() => { onProgress?.({ step: stage, feeling: a.feeling }); }, [stage, a.feeling, onProgress]);
  const go = (n) => { moved.current = true; setStep(n); };
  useEffect(() => { if (moved.current || autoFocus) top.current?.focus({ preventScroll: !moved.current }); }, [step, status, autoFocus]);

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!a.name.trim()) err.name = data.errName;
    if (a.byEmail ? !/^\S+@\S+\.\S{2,}$/.test(contact) : !contact) err.contact = a.byEmail ? data.errEmail : data.errMobile;
    setErrors(err);
    if (Object.keys(err).length) { document.getElementById(`${uid}-${err.name ? "name" : "contact"}`)?.focus(); return; }
    const honeypot = data.honeypotField || "company";
    setStatus("sending");
    const res = await submitForm(ENQUIRY_FORM, {
      service: a.service, name: a.name.trim(), ...(a.byEmail ? { email: contact } : { phone: contact }), method,
      message: a.message.trim(), town: local ? a.town.trim() : "", time: a.time, found: a.found,
      train: trainVal, coverage: coverage.status, goal: feel?.goal || goal, feeling: feel?.label || "", programme: plan,
      [honeypot]: new FormData(e.currentTarget).get(honeypot) || "",
    }, { honeypotField: honeypot });
    if (!res.ok) {
      const server = res.errors || {};
      if (Object.keys(server).length) setErrors({ ...(server.name && { name: server.name }), ...((server.email || server.phone) && { contact: server.email || server.phone }) });
      setStatus("error");
      return;
    }
    moved.current = true; setStatus("done");
    router.push(`/book/thank-you?${new URLSearchParams({ name: a.name, method, ...(res.eventId && { event: res.eventId }) })}`);
  }

  if (hidden) return null;

  const field = (key, name, props) => (
    <div className="bk-field">
      <label htmlFor={`${uid}-${key}`}>{label(name)}</label>
      <input id={`${uid}-${key}`} name={key} value={a[key]} onChange={(e) => set({ [key]: e.target.value })} aria-invalid={!!errors[key]} {...props} />
      {errors[key] && <p className="bk-err" role="alert">{errors[key]}</p>}
    </div>
  );
  const heads = `bk-q${headingClass ? ` ${headingClass}` : ""}`;

  return (
    <div className={`bk bk-${layout}`}>
      {editButton}
      <span hidden data-cms-form-declared={ENQUIRY_FORM} />
      <div className="bk-grid">
        <aside className="bk-side">
          <div className="bk-nick">
            <Image src={data.nickImage} alt={data.nickAlt} width={112} height={112} />
            <E.Image path="nickImage" />
            <p><b><E.Text path="nickTitle" /></b><E.Text path="nickText" /></p>
          </div>
          <ol>
            {data.stages.map((s, i) => <li key={i} data-on={i === stage} data-done={i < stage || done}><span>{i < stage || done ? <Icon name="check" size={15} /> : i + 1}</span><b><E.Text path={`stages.${i}.title`} /><small><E.Text path={`stages.${i}.sub`} /></small></b><E.Item path="stages" index={i} /></li>)}
            <E.Add path="stages" label="Add step" />
          </ol>
          <div className="bk-facts">
            {data.facts.map((f, i) => <p key={i}><span><b><E.Text path={`facts.${i}.title`} /></b><E.Text path={`facts.${i}.text`} /></span><E.Item path="facts" index={i} /></p>)}
            <E.Add path="facts" label="Add fact" />
          </div>
        </aside>

        <div className="bk-main">
          {done ? (
            <div className="bk-step bk-done">
              <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" pathLength="100" /><path d="M24 41l11 11 21-23" pathLength="100" /></svg>
              <Heading ref={top} tabIndex={-1} className={heads}><E.Text path="thanks" />{`, ${a.name}.`}</Heading>
              <p><E.Text path="doneA" /> {method.toLowerCase()} <E.Text path="doneB" /></p>
            </div>
          ) : step === 0 ? (
            <div className="bk-step" key="what">
              <p className="bk-count"><E.Text path="step1" /></p>
              <Heading ref={top} tabIndex={-1} className={heads}><E.Text path="q1" /></Heading>
              <p className="bk-lede"><E.Text path="ledeA" /> <b><E.Text path="ledeB" /></b> <E.Text path="ledeC" /></p>
              <div className="bk-choices" role="group" aria-label="Choose what to book">
                {data.choices.map((o, i) => (
                  <button key={i} type="button" style={{ "--i": i }} onClick={() => { set({ service: o.id }); go(1); }}>
                    <span><Icon name={CHOICE_ICON[o.id] || "chat"} size={24} /></span>
                    <b><E.Text path={`choices.${i}.title`} /><small><E.Text path={`choices.${i}.sub`} /></small></b>
                    <E.Item path="choices" index={i} />
                    <Icon name="arrow" size={18} />
                  </button>
                ))}
                <E.Add path="choices" label="Add choice" />
              </div>
              <p className="bk-hint"><Icon name="check" size={15} /> <E.Text path="hint" /></p>
              {voice && <figure className="bk-voice"><Icon name="star" size={18} /><blockquote>&ldquo;{voice.quote}&rdquo;</blockquote><figcaption>{voice.name}, <E.Text path="clientWord" /></figcaption></figure>}
            </div>
          ) : (
            <form className="bk-step" key="you" onSubmit={submit} noValidate data-cms-form={ENQUIRY_FORM}>
              <p className="bk-count"><button type="button" className="bk-back" onClick={() => go(0)} aria-label="Back to step 1"><Icon name="back" size={14} /></button> <E.Text path="step2" /></p>
              <Heading ref={top} tabIndex={-1} className={heads}><E.Text path="q2" /></Heading>
              <div className="bk-recap">
                <button type="button" onClick={() => go(0)} aria-label={`Change training: ${choice?.title || svc?.title || data.freeChat}`}><Icon name={svc?.icon || "chat"} size={15} /> {choice?.title || svc?.title || data.freeChat}{plan && ` · ${plan}`}</button>
              </div>
              {field("name", "name", { autoComplete: "given-name" })}
              {a.byEmail ? field("contact", "email", { type: "email", inputMode: "email", autoComplete: "email" }) : (
                <div className="bk-field">
                  <label htmlFor={`${uid}-contact`}>{label("phone")}</label>
                  <div className="bk-phone" data-invalid={!!errors.contact}>
                    <span><UkFlag id={`uk${uid.replace(/[^\w]/g, "")}`} /> <E.Text path="phonePrefix" /></span>
                    <input id={`${uid}-contact`} name="contact" type="tel" inputMode="tel" autoComplete="tel-national" placeholder={data.phonePlaceholder} value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!errors.contact} aria-describedby={`${uid}-phint`} />
                  </div>
                  {errors.contact && <p className="bk-err" role="alert">{errors.contact}</p>}
                  <p className="bk-phint" id={`${uid}-phint`}><E.Text path="phoneHint" /></p>
                </div>
              )}
              <button type="button" className="bk-swap" onClick={() => set({ byEmail: !a.byEmail, contact: "" })}>{a.byEmail ? <E.Text path="useMobile" /> : <E.Text path="useEmail" />}</button>
              <div className="bk-field">
                <label htmlFor={`${uid}-message`}>{label("message")} <em className="bk-opt"><E.Text path="optional" /></em></label>
                <textarea id={`${uid}-message`} name="message" rows={3} maxLength={1000} placeholder={data.messagePlaceholder} value={a.message} onChange={(e) => set({ message: e.target.value })} />
              </div>
              <details className="bk-more">
                <summary><E.Text path="more" /> <em><E.Text path="optional" /></em></summary>
                <div className="bk-extra">
                  {local && (
                    <div className="bk-row">
                      <label htmlFor={`${uid}-town`}>{label("town")}</label>
                      <input id={`${uid}-town`} name="town" placeholder={data.townPlaceholder} autoComplete="postal-code" value={a.town} onChange={(e) => set({ town: e.target.value })} />
                    </div>
                  )}
                  {local && coverage.status !== "empty" && (
                    <p className="bk-note" data-s={coverage.status} aria-live="polite">
                      {coverage.status === "covered" && <>{coverage.label}<E.Text path="covered" /></>}
                      {coverage.status === "likely" && <>{coverage.label}<E.Text path="likely" /></>}
                      {coverage.status === "outside" && <E.Text path="outside" />}
                      {coverage.status === "unsure" && <E.Text path="unsure" />}
                    </p>
                  )}
                  <div className="bk-row" role="group" aria-label="Best time to call">
                    <span>{label("time")}</span>
                    <div className="bk-pills">{(fieldOf("time").options || []).map((t, i) => <button key={i} type="button" aria-pressed={a.time === t} onClick={() => set({ time: a.time === t ? "" : t })}><E.Text path={`fields.${fieldIndex("time")}.options.${i}`} /></button>)}</div>
                  </div>
                  <div className="bk-row">
                    <label htmlFor={`${uid}-found`}>{label("found")}</label>
                    <select id={`${uid}-found`} name="found" value={a.found} onChange={(e) => set({ found: e.target.value })}>
                      <option value="">{data.chooseOne}</option>
                      {(fieldOf("found").options || []).map((o, i) => <option key={i}>{o}</option>)}
                    </select>
                  </div>
                </div>
              </details>
              <input type="text" name={data.honeypotField || "company"} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              {status === "error" && <p className="bk-err" role="alert"><E.Text path="errSend" />{contactChannels.email ? <> <a href={`mailto:${contactChannels.email}`}><E.Text path="errEmailMe" /></a></> : null}.</p>}
              <button type="submit" className="bk-btn" disabled={status === "sending"}>{status === "sending" ? <><span className="spinner" /> <E.Text path="sending" /></> : <><E.Text path="submit" /> <Icon name="arrow" size={18} /></>}</button>
              {feel && mirrorIndex >= 0 && <p className="bk-mirror"><b><E.Text path="nickSays" /></b> <E.Text path={`mirror.${mirrorIndex}.text`} /></p>}
              <p className="bk-fine"><Icon name="lock" size={13} /> <E.Text path="fine" /> <Link href="/privacy" onClick={onNavigate}><E.Text path="privacy" /></Link></p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
