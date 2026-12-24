"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { checkCoverage } from "@/lib/areas";
import { submitLead, track } from "@/lib/leads";
import { site } from "@/lib/site";
import { serviceFromHints, serviceOptions } from "@/lib/studio";
import Icon from "./Icon";

const ids = ["1to1", "partner", "group", "online", "consult"];
const choices = serviceOptions.filter((o) => ids.includes(o.id));
const times = ["Mornings", "Afternoons", "Evenings", "Weekends", "Any time"];
const does = [
  ["Comes to you", "Nick brings every piece of kit to your home or garden in East Devon."],
  ["23 years of coaching", "Since 2003, including ten years in Dubai."],
  ["Built for over-40s", "Calm, private, home personal training that fits your life."],
];
const isEmail = (v) => v.includes("@");

// One clean booking section: Nick and what he does on one side, a short visual form on the other.
export default function BookForm({ train = "", service = "" }) {
  const uid = useId();
  const router = useRouter();
  const start = serviceFromHints({ train, service });
  const [a, setA] = useState({ service: ids.includes(start) ? start : "1to1", name: "", contact: "", town: "", when: "" });
  const [err, setErr] = useState({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const set = (p) => { setA((x) => ({ ...x, ...p })); setErr({}); };
  const svc = serviceOptions.find((o) => o.id === a.service);

  async function submit(e) {
    e.preventDefault();
    const er = {};
    const v = a.contact.trim();
    if (!a.name.trim()) er.name = "Please add your first name.";
    if (isEmail(v) ? !/^\S+@\S+\.\S{2,}$/.test(v) : !/^\+?[\d\s()-]{10,17}$/.test(v)) er.contact = "Please enter a mobile number or an email address.";
    setErr(er);
    if (Object.keys(er).length) return;
    if (new FormData(e.currentTarget).get("company")) return;
    setSending(true); setFailed(false);
    const method = isEmail(v) ? "Email" : "Phone";
    const q = new URLSearchParams(window.location.search);
    try {
      const res = await submitLead({
        name: a.name, contact: v, method, train: svc.train, town: a.town, coverage: a.town ? checkCoverage(a.town).status : "",
        service: svc.title, times: a.when, sourcePage: window.location.pathname, referrer: document.referrer, quick: "book",
        campaign: Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_"))),
      });
      track("generate_lead", { variant: "book", train: svc.train });
      router.push(`/book/thank-you?${new URLSearchParams({ name: a.name, method, delivered: res.delivered ? "1" : "0" })}`);
    } catch { setSending(false); setFailed(true); }
  }

  return (
    <div className="bf">
      <aside className="bf-nick">
        <div className="bf-photo"><Image src="/images/nick-hero-cutout.png" alt="Nick Kelly, home personal trainer" fill sizes="(min-width: 900px) 36vw, 90vw" priority /></div>
        <div className="bf-says">
          <p className="bf-kicker">Free 15-minute consultation</p>
          <h1>Meet Nick.</h1>
          <ul>{does.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul>
        </div>
      </aside>

      <form className="bf-form" onSubmit={submit} noValidate>
        <h2>Book your free call</h2>
        <p className="bf-sub">Choose how you would like to train, then tell Nick where to reach you.</p>

        <fieldset className="bf-tiles">
          <legend>1. How would you like to train?</legend>
          {choices.map((o) => (
            <label key={o.id} data-on={a.service === o.id}>
              <input type="radio" name="service" value={o.id} checked={a.service === o.id} onChange={() => set({ service: o.id })} />
              <span className="bf-img"><Image src={o.img} alt="" fill sizes="160px" /></span>
              <span className="bf-txt"><b>{o.title}</b><small>{o.sub}</small></span>
              <i aria-hidden="true"><Icon name="check" size={16} /></i>
            </label>
          ))}
        </fieldset>

        <div className="bf-fields">
          <p className="bf-step">2. Where should Nick reach you?</p>
          <div className="bf-row">
            <div><label htmlFor={`${uid}-n`}>First name</label><input id={`${uid}-n`} autoComplete="given-name" value={a.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={!!err.name} />{err.name && <p className="bf-err" role="alert">{err.name}</p>}</div>
            <div><label htmlFor={`${uid}-c`}>Mobile or email</label><input id={`${uid}-c`} inputMode="email" autoComplete="on" value={a.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={!!err.contact} />{err.contact && <p className="bf-err" role="alert">{err.contact}</p>}</div>
          </div>
          {svc.train !== "online" && (
            <div><label htmlFor={`${uid}-t`}>Town or postcode <em>optional</em></label><input id={`${uid}-t`} autoComplete="postal-code" value={a.town} onChange={(e) => set({ town: e.target.value })} /></div>
          )}
          <div className="bf-when" role="group" aria-label="Best time to contact you">
            <span>Best time <em>optional</em></span>
            {times.map((t) => <button key={t} type="button" aria-pressed={a.when === t} onClick={() => set({ when: a.when === t ? "" : t })}>{t}</button>)}
          </div>
        </div>

        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        {failed && <p className="bf-err" role="alert">Something went wrong. Please try again, or <a href={`mailto:${site.email}`}>email Nick</a>.</p>}
        <button className="x-btn x-btn-primary bf-go" disabled={sending}>{sending ? "Sending…" : <>Book my free call <Icon name="arrow" size={18} /></>}</button>
        <p className="bf-fine">Free, no obligation. Used only to reply to you.</p>
      </form>
    </div>
  );
}
