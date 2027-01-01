"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import Legacy from "./Legacy";

// /about-nick, the hero (block "about-hero"): my story in three chapters. Each chapter has its own footage behind
// it, and the footage changes with a wipe. Every time a chapter begins, a dumbbell is dropped onto the line above it,
// hard: the screen shakes, a shockwave runs along the floor and the dust jumps. The weight stays where it landed.
// The words are the block's; the footage of each chapter stays in code, by position.
const FILMS = [
  { video: "meet-nick", pos: "62% 30%" },
  { video: "kettlebell", pos: "50% 40%" },
  { video: "jetty", pos: "50% 40%" },
];
const defaults = {
  home: "Home",
  crumb: "About Nick",
  kicker: "About me · 23 years coaching",
  title: "I'm Nick Kelly. 23 years",
  titleEm: "of home personal training.",
  cta: CTA,
  chapters: [
    { tab: "Who I am", text: "I'm Nick Kelly, a home personal trainer based in Axminster. I'm approaching 50 myself, so I know staying fit and active matters more as we get older." },
    { tab: "What I believe", text: "There is no standard programme, because there is no standard client. I make the programme fit you: patient progress and confidence, not punishment." },
    { tab: "My experience", text: "Coaching since 2003, ten of those years with private clients in Dubai. I know when to push, when to adapt, and when you're capable of more than you believe." },
  ],
  next: "How I got here",
};
const MS = 2000; // phones and tablets hold each chapter for 4 seconds
const MS_PHONE = 4000;
const dust = [[-46, -26], [-30, -40], [-14, -30], [16, -34], [32, -42], [50, -24], [-60, -12], [64, -10]];

export default function Film() {
  const { data, hidden, E, editButton } = useCms("about-hero", defaults, { label: "About: hero" });
  const chapters = data.chapters;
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
  if (hidden) return null;

  return (
    <section className="ab-hero" ref={ref} style={{ "--ms": `${ms}ms` }} data-beat={beat % 2} data-play={play || still ? "true" : "false"}>
      {editButton}
      <div className="ab-film" data-shot={at}>
        {chapters.map((c, i) => {
          const f = FILMS[i] || FILMS[0];
          return (
            <video key={i} ref={(el) => { vids.current[i] = el; }} className="ab-vid" data-on={i === at} muted loop playsInline preload={i === 0 ? "auto" : "metadata"} poster={`/media/${f.video}.jpg`} style={{ objectPosition: f.pos }} aria-hidden={i !== at} aria-label={i === 0 ? "Nick talking about his coaching" : undefined} disablePictureInPicture>
              <source src={`/media/${f.video}.mp4`} type="video/mp4" />
            </video>
          );
        })}
        <i className="ab-wipe" key={`wipe-${at}`} aria-hidden="true" />
        <Legacy />
      </div>
      <div className="wrap ab-hero-grid">
        <div className="ab-intro">
          <nav className="ab-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="home" /></Link> / <span aria-current="page"><E.Text path="crumb" /></span></nav>
          <p className="ab-kicker"><E.Text path="kicker" /></p>
          <h1><span><E.Text path="title" /></span> <em><E.Text path="titleEm" /></em></h1>
          <div className="ab-actions">
            <EnquireButton><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>
        <div className="ab-chapters">
          {chapters.map((c, i) => (
            <div key={i} className="ab-chapter" data-on={i === at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <i className="ab-bar" key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
                {i === at && (still || play) && (
                  <span className="ab-slam" key={`slam-${at}-${play}`} data-still={still || undefined} aria-hidden="true">
                    <span className="ab-ring" /><span className="ab-ring ab-ring2" />
                    <span className="ab-glow" />
                    {dust.map(([dx, dy], k) => <b key={k} style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, "--k": k }} />)}
                  </span>
                )}
                <span className="ab-num">0{i + 1}</span><span className="ab-t"><E.Text path={`chapters.${i}.tab`} /></span>
              </button>
              <p><E.Text path={`chapters.${i}.text`} multiline /></p>
              <E.Item path="chapters" index={i} />
            </div>
          ))}
        </div>
        <E.Add path="chapters" label="Add chapter" />
      </div>
      <a className="ab-next" href="#journey"><E.Text path="next" /></a>
    </section>
  );
}
