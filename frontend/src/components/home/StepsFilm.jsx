"use client";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import useFreshHeading from "./useFreshHeading";

/* "How it works" on the home page: block "home-how" (every word; the film stays in code). */
const defaults = {
  eyebrowL: "Getting started",
  title1: "Book in",
  title2: "a minute.",
  titleBlue1: "Train at",
  titleBlue2: "your door.",
  pills: ["Free", "15 minutes", "No pressure"],
  kitLabel: "I bring",
  kit: ["Dumbbells", "Kettlebells", "TRX", "Bands", "Slam balls", "Boxing"],
  watchTitle: "Watch: how it works",
  watchText: "See how I bring home personal training to your home",
  soundOff: "Tap for sound",
  soundOn: "Sound on",
  eyebrowR: "How it works",
  steps: [
    { head: "Tell me what you want", line: "One minute of taps." },
    { head: "Have a free chat", line: "15 minutes. No pressure." },
    { head: "I turn up with everything", line: "Your plan, at your door." },
  ],
  bookTitle: "How to book",
  book: [
    { head: "Free 15-min call", line: "Phone or video" },
    { head: "Your plan", line: "Built around your goals" },
    { head: "I come to you", line: "All equipment included" },
  ],
  cta: CTA, // R29: the one primary call to action (was "Book my free consultation")
  note: "Free · 15 minutes · no obligation",
};
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// How it works as one full-width band of three panels: the pitch, the film (in its own 3:5 frame, never cropped),
// and the three steps ending in the booking button. The panels slide in from the sides and the film opens like shutters;
// the steps are a plain numbered list.
export default function StepsFilm() {
  const { data, hidden, E, editButton, editMode } = useCms("home-how", defaults, { label: "Home: how it works" });
  const [headRef, headKey] = useFreshHeading(editMode);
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
    if (!el) return undefined;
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

  if (hidden) return null;
  return (
    <div className="sf" ref={root} data-in={shown === null ? "init" : String(shown)}>
      {editButton}
      <div className="sf-l">
        <p className="sf-eyebrow sf-eyebrow-l"><E.Text path="eyebrowL" /></p>
        <h2 ref={headRef} key={headKey}><E.Text path="title1" /> <br className="sf-br" /><E.Text path="title2" /> <span className="sf-blue"><E.Text path="titleBlue1" /> <br className="sf-br" /><E.Text path="titleBlue2" /></span></h2>
        <ul className="sf-pills">
          {data.pills.map((t, k) => <li key={k} style={{ "--k": k }}><Icon name="check" size={16} /><E.Text path={`pills.${k}`} /><E.Item path="pills" index={k} /></li>)}
          <E.Add path="pills" label="Add point" />
        </ul>
        <div className="sf-kit">
          <p><E.Text path="kitLabel" /></p>
          <ul>
            {data.kit.map((t, k) => <li key={k} style={{ "--k": k }}><E.Text path={`kit.${k}`} /><E.Item path="kit" index={k} /></li>)}
            <E.Add path="kit" label="Add kit" />
          </ul>
        </div>
      </div>

      <div className="sf-vc">
        <div className="sf-watch"><strong><E.Text path="watchTitle" /></strong><span><E.Text path="watchText" /></span></div>
        <div className="sf-v">
          <video ref={v} src="/media/ad.mp4" poster="/media/ad-poster.jpg" muted loop playsInline preload="none" aria-label="Nick Kelly Fitness: how it works"
            onTimeUpdate={tick} onLoadedMetadata={tick} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          <div className="sf-ctl">
            <button type="button" className="sf-pp" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}><Icon name={playing ? "pause" : "play"} size={20} /></button>
            <span className="sf-time" aria-hidden="true">{clock(cur)} / {clock(len || 81)}</span>
            <button type="button" className="sf-sound" data-muted={muted} onClick={sound} aria-pressed={!muted}><Icon name={muted ? "volume-off" : "volume"} size={18} /><span className="sf-sound-t">{muted ? <E.Text path="soundOff" /> : <E.Text path="soundOn" />}</span></button>
          </div>
          </div>
      </div>

      <div className="sf-r">
        <p className="sf-eyebrow"><E.Text path="eyebrowR" /></p>
        <ol className="sf-steps">
          {data.steps.map((st, k) => (
            <li key={k} style={{ "--k": k }}>
              <span className="sf-num" aria-hidden="true">{String(k + 1).padStart(2, "0")}</span>
              <span className="sf-t"><strong><E.Text path={`steps.${k}.head`} /></strong><small><E.Text path={`steps.${k}.line`} /></small></span>
              <E.Item path="steps" index={k} />
            </li>
          ))}
        </ol>
        <E.Add path="steps" label="Add step" />
        <div className="sf-bkw">
          <p className="sf-bk-h"><E.Text path="bookTitle" /></p>
          <ol className="sf-book">{data.book.map((bk, k) => <li key={k}><b aria-hidden="true">{k + 1}</b><span><strong><E.Text path={`book.${k}.head`} /></strong><small><E.Text path={`book.${k}.line`} /></small></span><E.Item path="book" index={k} /></li>)}</ol>
          <E.Add path="book" label="Add booking step" />
        </div>
        <div className="sf-act">
          <EnquireButton className="x-btn x-btn-primary sf-cta" data-magnetic><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          <p><E.Text path="note" /></p>
        </div>
      </div>
    </div>
  );
}
