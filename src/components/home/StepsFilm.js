"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

const steps = [
  ["01", "Tell me what you want", "One minute of taps."],
  ["02", "Have a free chat", "15 minutes. No pressure."],
  ["03", "I turn up with everything", "Your plan, at your door."],
];
const book = [
  ["Free 15-min call", "Phone or video"],
  ["Your plan", "Built around your goals"],
  ["Nick comes to you", "All equipment included"],
];
const kit = ["Dumbbells", "Kettlebells", "TRX", "Bands", "Slam balls", "Boxing"];
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// How it works as one full-width band of three panels: the pitch, the film (in its own 3:5 frame, never cropped),
// and the three steps ending in the booking button. The panels slide in from the sides and the film opens like shutters;
// the steps are a plain numbered list.
export default function StepsFilm({
  eyebrowL = "Getting started",
  title = <>Book in <br className="sf-br" />a minute. <span className="sf-blue">Train at <br className="sf-br" />your door.</span></>,
  pills = ["Free", "15 minutes", "No pressure"],
  kitLabel = "Nick brings",
  items = kit,
  eyebrowR = "How it works",
  list = steps,
  cta = "Book my free consultation",
  note = "Free · 15 minutes · no obligation",
  enquiry = {},
}) {
  const root = useRef(null);
  const v = useRef(null);
  const [shown, setShown] = useState(null); // null before mount: everything stays visible if scripts never run
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [len, setLen] = useState(0);
  const [cur, setCur] = useState(0);

  // The entrance plays (and replays) each time the band scrolls into view; the film only runs while it is visible.
  useEffect(() => {
    const el = root.current, video = v.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setShown(reduce || el.getBoundingClientRect().top < window.innerHeight * 0.9);
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      if (e.intersectionRatio >= 0.3) { setShown(true); video.play().catch(() => {}); }
      else if (e.intersectionRatio === 0) { setShown(false); video.pause(); }
    }, { threshold: [0, 0.3] });
    io.observe(el);
    let raf = 0;
    const onScroll = () => {
      if (raf || reduce) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const b = el.getBoundingClientRect();
        el.style.setProperty("--sp", Math.min(1, Math.max(0, 1 - b.bottom / (window.innerHeight + b.height))).toFixed(3));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const tick = (e) => {
    const el = e.currentTarget;
    if (!el.duration) return;
    setLen(el.duration); setCur(el.currentTime);
  };
  const toggle = () => { const el = v.current; if (el.paused) el.play().catch(() => {}); else el.pause(); };
  const sound = () => { const el = v.current; el.muted = !el.muted; setMuted(el.muted); el.play().catch(() => {}); };

  return (
    <div className="sf" ref={root} data-in={shown === null ? "init" : String(shown)}>
      <div className="sf-l">
        <Icon name="dumbbell" size={460} className="sf-deco" />
        <p className="sf-eyebrow sf-eyebrow-l">{eyebrowL}</p>
        <h2>{title}</h2>
        <ul className="sf-pills">{pills.map((t, k) => <li key={t} style={{ "--k": k }}><Icon name="check" size={16} />{t}</li>)}</ul>
        <div className="sf-kit">
          <p>{kitLabel}</p>
          <ul>{items.map((t, k) => (typeof t === "string" ? <li key={t} style={{ "--k": k }}>{t}</li> : <li key={t.href} style={{ "--k": k }}><Link href={t.href}>{t.label}</Link></li>))}</ul>
        </div>
      </div>

      <div className="sf-vc">
        <div className="sf-watch"><strong>Watch: how it works</strong><span>See how Nick brings personal training to your home</span></div>
        <div className="sf-v">
          <video ref={v} src="/media/ad.mp4" poster="/media/ad-poster.jpg" muted loop playsInline preload="metadata" aria-label="Nick Kelly Fitness: how it works"
            onTimeUpdate={tick} onLoadedMetadata={tick} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          <div className="sf-ctl">
            <button type="button" className="sf-pp" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}><Icon name={playing ? "pause" : "play"} size={20} /></button>
            <span className="sf-time" aria-hidden="true">{clock(cur)} / {clock(len || 81)}</span>
            <button type="button" className="sf-sound" data-muted={muted} onClick={sound} aria-pressed={!muted}><Icon name={muted ? "volume-off" : "volume"} size={18} />{muted ? "Tap for sound" : "Sound on"}</button>
          </div>
          </div>
      </div>

      <div className="sf-r">
        <p className="sf-eyebrow">{eyebrowR}</p>
        <ol className="sf-steps">
          {list.map(([n, head, line], k) => (
            <li key={n} style={{ "--k": k }}>
              <span className="sf-num" aria-hidden="true">{n}</span>
              <span className="sf-t"><strong>{head}</strong><small>{line}</small></span>
            </li>
          ))}
        </ol>
        <div className="sf-bkw">
          <p className="sf-bk-h">How to book</p>
          <ol className="sf-book">{book.map(([h, l], k) => <li key={h}><b aria-hidden="true">{k + 1}</b><span><strong>{h}</strong><small>{l}</small></span></li>)}</ol>
        </div>
        <div className="sf-act">
          <EnquireButton className="x-btn x-btn-primary sf-cta" data-magnetic {...enquiry}>{cta} <Icon name="arrow" size={18} /></EnquireButton>
          <p>{note}</p>
        </div>
      </div>
    </div>
  );
}
