"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";

const HOLD = 5500;

// "How it works" as three full-height cards in one row. The chosen card opens wide to show its footage and one
// calm interface panel; the other two stay narrow beside it, so all three steps are always in view. It advances
// by itself, pauses only while off screen, and any card can be chosen.
export default function HowStory({ name, hub }) {
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setAt((a) => (a + 1) % 3), HOLD);
    return () => clearTimeout(t);
  }, [at, seen]);

  const run = seen;
  const cards = [
    {
      title: "A free 15-minute chat", text: "Tell Nick your goals and what a good week looks like. No obligation.", label: "Chat",
      media: <VideoLoop name="talk" className="vh-media" />,
      ui: (
        <div className="vh-ui vh-call">
          <div className="vs" style={{ "--d": 0.15 }}>
            <Image src="/images/nick-portrait.jpg" alt="" width={46} height={46} className="vh-av" />
            <span><b>Nick Kelly</b><small>Free consultation</small></span>
            <em>15:00</em>
          </div>
          <div className="vh-clock vs" style={{ "--d": 0.35 }} aria-hidden="true"><i /></div>
          <ul className="vh-goals">
            {[["Strength", 1], ["Balance", 1], ["Mobility", 0], ["Confidence", 0]].map(([g, on], k) => (
              <li key={g} className="vs" data-on={on} style={{ "--d": 0.8 + k * 0.3 }}>{on ? <Icon name="check" size={13} /> : null}{g}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      title: "A plan around your home", text: "Strength, balance and mobility, shaped to your space and your pace.", label: "Plan",
      media: <Image src="/photos/client-garden-floor.jpg" alt="" fill sizes="(max-width: 960px) 100vw, 60vw" className="vh-media" style={{ objectPosition: "50% 40%" }} />,
      ui: (
        <div className="vh-ui vh-week">
          <div className="vh-wtop vs" style={{ "--d": 0.15 }}><b>Your week</b><span>Living room</span><span>Garden</span></div>
          <ul>
            {[["Mon", "Strength", 78], ["Wed", "Balance and mobility", 62], ["Fri", "Full body", 90]].map(([d, t, w], k) => (
              <li key={d} className="vs" style={{ "--d": 0.45 + k * 0.45, "--w": `${w}%` }}>
                <strong>{d}</strong><span><b>{t}</b><small>45 min</small></span><i aria-hidden="true"><u /></i>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      title: "Nick arrives with the kit", text: `Sessions come to you in ${name}. You just need a little clear floor.`, label: "Arrive",
      media: <Image src="/photos/kit-garden.jpg" alt="" fill sizes="(max-width: 960px) 100vw, 60vw" className="vh-media" />,
      ui: (
        <div className="vh-ui vh-arrive">
          <ol>
            {[[`Leaves ${hub}`, "Everything loaded"], ["Kettlebells · bands · TRX", "Ready to set up"], [`At your door in ${name}`, "First rep, on time"]].map(([t, s], k) => (
              <li key={t} className="vs" style={{ "--d": 0.25 + k * 0.75 }}>
                <i aria-hidden="true">{k === 2 ? <Icon name="check" size={13} /> : null}</i>
                <span><b>{t}</b><small>{s}</small></span>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ];

  return (
    <div className="vh" ref={root} style={{ "--hold": `${HOLD}ms` }}>
      <ol className="vh-rail" aria-hidden="true">
        {cards.map((c, k) => (
          <li key={c.label} data-on={at === k} data-done={at > k} onClick={() => setAt(k)}>
            <span>0{k + 1}</span><b>{c.label}</b><i><u key={`${k}-${at === k && run}`} data-run={at === k && run} /></i>
          </li>
        ))}
      </ol>
      <div className="vh-cards" role="tablist" aria-label="How it works">
        {cards.map((c, k) => (
          <article key={c.title} className="vh-card" data-on={at === k} onClick={() => setAt(k)}>
            <div className="vh-bg">{c.media}</div>
            <button type="button" role="tab" aria-selected={at === k} className="vh-head" onClick={() => setAt(k)}>
              <span className="vh-num">0{k + 1}</span>
              <span className="vh-title">{c.title}</span>
            </button>
            <p className="vh-text">{c.text}</p>
            {at === k && c.ui}
          </article>
        ))}
      </div>
      {/* phones and tablets: the footage fills the section and the step reads from this block along the bottom */}
      <div className="vh-stage">
        <div className="vh-st-copy">
          <h3 className="vh-st-title" key={`h${at}`}>{cards[at].title}</h3>
          <p className="vh-st-text" key={`t${at}`}>{cards[at].text}</p>
        </div>
        <div className="vh-st-panel" key={`p${at}`}>{cards[at].ui}</div>
        <ol className="vh-tabs" role="tablist" aria-label="Choose a step">
          {cards.map((c, k) => (
            <li key={c.label}>
              <button type="button" role="tab" aria-selected={at === k} data-on={at === k} data-done={at > k} onClick={() => setAt(k)}>
                <span>0{k + 1}</span><b>{c.label}</b><i><u key={`${k}-${at === k && run}`} data-run={at === k && run} /></i>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
