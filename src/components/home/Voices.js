"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { testimonials } from "@/lib/content";
import { site } from "@/lib/site";

// What changed for each person, led by the result. No photographs are tied to anyone's name.
const lead = { Angela: ["12kg lost", "Real progress"], Simon: ["Convenient", "Training that comes to him"], Laura: ["Calm", "Strength & routine"], Brittany: ["Structured", "Structure & confidence"] };

function GoogleG({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}
const Stars = () => <span className="vs-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={16} />)}</span>;

// Reviews: one quote slides in from the side at a time, the result tabs underneath carry a sliding underline,
// and a Google badge links to the real profile. Hover pauses; swipe, arrows and tabs all work.
export default function Voices() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [on, setOn] = useState(null);
  const root = useRef(null);
  const tabs = useRef(null);
  const touch = useRef(null);
  const n = testimonials.length;
  const g = site.google;
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.3) setOn(true); else if (e.intersectionRatio === 0) setOn(false); }, { threshold: [0, 0.3] });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (hold || on === false || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000);
    return () => clearInterval(t);
  }, [hold, on, n]);
  useEffect(() => {
    const el = tabs.current;
    const place = () => { const b = el.querySelector('[aria-selected="true"]'); if (b) { el.style.setProperty("--x", `${b.offsetLeft}px`); el.style.setProperty("--w", `${b.offsetWidth}px`); } };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [i]);

  return (
    <div className="vs" ref={root} data-in={on === null ? "init" : String(on)} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="vs-photo" aria-hidden="true">
        <Image src="/photos/detail-kettlebell.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 34vw" />
      </div>
      <div className="vs-main">
        <div className="vs-top">
          <h2>Real people. Real <em>progress.</em></h2>
          <a className="vs-g" href={g.url} target="_blank" rel="noopener noreferrer" aria-label={g.count ? `Rated ${g.rating} from ${g.count} Google reviews. Read reviews on Google` : "Read our reviews on Google"}>
            <GoogleG />
            <span className="vs-g-t">
              {g.rating && g.count ? <><b>{g.rating}</b><Stars /><small>{g.count} Google reviews</small></> : <><b>Google reviews</b><small>Read what clients say</small></>}
            </span>
            <Icon name="arrow" size={16} />
          </a>
        </div>

        <div className="vs-view" onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); }}>
          <div className="vs-track" style={{ translate: `${-i * 100}% 0` }} aria-live="polite">
            {testimonials.map((t, k) => (
              <figure key={t.name} className="vs-slide" data-on={k === i} aria-hidden={k !== i} inert={k !== i || undefined}>
                <p className="vs-chip">{t.tag}</p>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className="vs-av" aria-hidden="true">{t.name[0]}</span><span><b>{t.name}</b>, client</span></figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="vs-nav">
          <div className="vs-tabs" ref={tabs} role="tablist" aria-label="Client stories">
            {testimonials.map((t, k) => {
              const [b, sub] = lead[t.name] ?? [t.tag, ""];
              return <button key={t.name} type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}><strong>{b}</strong><small>{sub}</small></button>;
            })}
            <i className="vs-line" aria-hidden="true" />
          </div>
          <div className="vs-arrows">
            <button type="button" onClick={() => go(-1)} aria-label="Previous story"><Icon name="back" size={20} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next story"><Icon name="arrow" size={20} /></button>
          </div>
        </div>

        <div className="vs-foot">
          <EnquireButton className="x-btn x-btn-primary" data-magnetic>Start your own story <Icon name="arrow" size={18} /></EnquireButton>
          <Link className="x-link" href="/client-stories">More stories <Icon name="arrow" size={16} /></Link>
          <p>Individual experiences, shared with permission. Results vary and are never guaranteed.</p>
        </div>
      </div>
    </div>
  );
}
