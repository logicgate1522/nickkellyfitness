"use client";
import { useEffect, useRef, useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import Legacy from "./Legacy";

// Nick's story in three chapters. Each chapter has its own footage behind it, and the footage changes with a wipe.
// Every time a chapter begins, a dumbbell is dropped onto the line above it, hard: the screen shakes, a shockwave runs along the floor
// and the dust jumps. The weight stays where it landed.
const chapters = [
  { tab: "Who I am", text: "I'm Nick Kelly, a private personal trainer based in Axminster. I'm approaching 50 myself, so I know staying fit and active matters more as we get older.", video: "meet-nick", pos: "62% 30%" },
  { tab: "What I believe", text: "There is no standard programme, because there is no standard client. I make the programme fit you: patient progress and confidence, not punishment.", video: "kettlebell", pos: "50% 40%" },
  { tab: "My experience", text: "Coaching since 2003, ten of those years with private clients in Dubai. I know when to push, when to adapt, and when you're capable of more than you believe.", video: "jetty", pos: "50% 40%" },
];
const MS = 2000; // phones and tablets hold each chapter for 4 seconds
const MS_PHONE = 4000;
const dust = [[-46, -26], [-30, -40], [-14, -30], [16, -34], [32, -42], [50, -24], [-60, -12], [64, -10]];

const Bell = () => (
  <svg viewBox="0 0 72 30" aria-hidden="true">
    <rect x="23" y="12" width="26" height="6" rx="2" className="b-bar" />
    <rect x="12" y="3" width="11" height="24" rx="3" className="b-plate" /><rect x="3" y="8" width="9" height="14" rx="2.5" className="b-plate b-in" />
    <rect x="49" y="3" width="11" height="24" rx="3" className="b-plate" /><rect x="60" y="8" width="9" height="14" rx="2.5" className="b-plate b-in" />
  </svg>
);

export default function Film({ children }) {
  const [ms, setMs] = useState(MS);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 899px)");
    const set = () => setMs(m.matches ? MS_PHONE : MS);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, []);
  const { ref, step, play, still, go } = useAutoStep(chapters.length, ms, 0.2);
  const at = still ? 0 : step;
  const vids = useRef([]);
  const [beat, setBeat] = useState(0); // counts every hit, so the shake restarts each time (three chapters is an odd number)
  const [seen, setSeen] = useState(`${at}-${play}`);
  if (seen !== `${at}-${play}`) { setSeen(`${at}-${play}`); setBeat(beat + 1); }

  // only the visible chapter's footage plays
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === at && play) v.play().catch(() => {});
      else if (i !== at) setTimeout(() => { if (vids.current[i] && i !== at) vids.current[i].pause(); }, 1200);
    });
  }, [at, play]);
  useEffect(() => { vids.current.forEach((v) => { if (v) v.preload = "auto"; }); }, []);

  return (
    <section className="ab-hero" ref={ref} style={{ "--ms": `${ms}ms` }} data-beat={beat % 2} data-play={play || still ? "true" : "false"}>
      <div className="ab-film" data-shot={at}>
        {chapters.map((c, i) => (
          <video key={c.video} ref={(el) => { vids.current[i] = el; }} className="ab-vid" data-on={i === at} muted loop playsInline preload={i === 0 ? "auto" : "metadata"} poster={`/media/${c.video}.jpg`} style={{ objectPosition: c.pos }} aria-hidden={i !== at} aria-label={i === 0 ? "Nick talking about his coaching" : undefined} disablePictureInPicture>
            <source src={`/media/${c.video}.mp4`} type="video/mp4" />
          </video>
        ))}
        <i className="ab-wipe" key={`wipe-${at}`} aria-hidden="true" />
        <Legacy />
      </div>
      <div className="wrap ab-hero-grid">
        <div className="ab-intro">
          {children}
          <div className="ab-actions">
            <EnquireButton>Talk to Nick <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
        <div className="ab-chapters">
          {chapters.map((c, i) => (
            <div key={c.tab} className="ab-chapter" data-on={i === at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <i className="ab-bar" key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
                {i === at && (still || play) && (
                  <span className="ab-slam" key={`slam-${at}-${play}`} data-still={still || undefined} aria-hidden="true">
                    <span className="ab-bell"><Bell /></span>
                    <span className="ab-ring" /><span className="ab-ring ab-ring2" />
                    <span className="ab-glow" />
                    {dust.map(([dx, dy], k) => <b key={k} style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, "--k": k }} />)}
                  </span>
                )}
                <span className="ab-num">0{i + 1}</span><span className="ab-t">{c.tab}</span>
              </button>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
      <a className="ab-next" href="#journey">How I got here</a>
    </section>
  );
}
