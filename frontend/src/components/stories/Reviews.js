"use client";
import SectionCta from "../SectionCta";
import { useEffect, useRef, useState } from "react";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

// Topics are matched on the reviewers' own words.
const topics = [
  ["All reviews", /./],
  ["Confidence", /confiden|nervous|comfortable|believe|doubt/i],
  ["Results", /result|strength|stronger|weight|progress|difference|fitter/i],
  ["Knowledge", /knowledg|experience|professional|knows/i],
  ["Home & kit", /home|house|barn|equipment/i],
];
const MS = 7000;
// offers "Read the full review" only when the card has actually cut the text off
const fit = (p) => {
  if (!p) return;
  const check = () => { p.closest("figure").dataset.cut = p.scrollHeight > p.clientHeight + 2; };
  const watch = new ResizeObserver(check);
  watch.observe(p);
  return () => watch.disconnect();
};
const Stars = () => <span className="rv-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={18} />)}</span>;
const Who = ({ name, when }) => (
  <p className="rv-who"><i aria-hidden="true">{name[0].toUpperCase()}</i><span><b>{name}</b><small>Google review · {when}</small></span></p>
);

export default function Reviews() {
  const g = site.google;
  const dialog = useRef(null);
  const strip = useRef(null);
  const [topic, setTopic] = useState(0);
  const [full, setFull] = useState(null);
  const [held, setHeld] = useState(false);
  const [chosen, setChosen] = useState(false);
  const list = reviews.filter(([, , text]) => topics[topic][1].test(text));
  // reading (pointer or keyboard on the stage, or the pop-up) holds the current review
  const { ref, step, play, still, go } = useAutoStep(list.length, held || full ? 1e9 : MS);
  const i = still && !chosen ? 0 : step % list.length;
  const [name, when, text] = list[i];
  const running = play && !held && !full;

  const show = (n) => { setChosen(true); go((n + list.length) % list.length); };
  const pick = (t) => { setTopic(t); setChosen(true); go(0); };
  // keep the current face in view within its own strip, without moving the page
  useEffect(() => {
    const el = strip.current;
    const face = el.children[i];
    el.scrollTo({ left: face.offsetLeft - el.clientWidth / 2 + face.offsetWidth / 2, behavior: "smooth" });
  }, [i, topic]);

  return (
    <section className="rv" aria-labelledby="rv-h" ref={ref} data-play={play}>
      <div className="wrap rv-grid">
        <header className="rv-side">
          <div className="rv-seal">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="88" />
              <circle cx="100" cy="100" r="88" className="rv-arc" pathLength="100" />
              <circle cx="100" cy="100" r="74" className="rv-ticks" />
            </svg>
            <p><b>{g.rating}</b><Stars /></p>
          </div>
          <h2 id="rv-h">{g.count} <span>five-star</span> reviews on <em>Google.</em></h2>
          <div className="rv-topics" role="group" aria-label="Show reviews that mention">
            {topics.map(([t], k) => <button key={t} type="button" aria-pressed={k === topic} onClick={() => pick(k)}>{t}</button>)}
          </div>
          <a href={g.url} target="_blank" rel="noopener noreferrer">See them on Google <Icon name="arrow" size={16} /></a>
        </header>

        <div className="rv-main">
          <div className="rv-deck" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <figure className="rv-card" key={`${topic}-${i}`}>
              <span className="rv-mark" aria-hidden="true">&rdquo;</span>
              <Stars />
              <blockquote data-size={text.length < 90 ? "xl" : text.length < 200 ? "l" : "m"}><p ref={fit}>{text}</p></blockquote>
              <button type="button" className="rv-read" onClick={() => { setFull([name, when, text]); dialog.current.showModal(); }}>Read the full review</button>
              <figcaption><Who name={name} when={when} /></figcaption>
              <span className="rv-time" data-on={running} style={{ "--ms": `${MS}ms` }} aria-hidden="true" />
            </figure>
          </div>

          <div className="rv-nav">
            <button type="button" onClick={() => show(i - 1)} aria-label="Previous review"><Icon name="back" /></button>
            <ul ref={strip}>
              {list.map(([n, w], k) => (
                <li key={n + w}><button type="button" aria-current={k === i} aria-label={`Review by ${n}`} onClick={() => show(k)}>{n[0].toUpperCase()}</button></li>
              ))}
            </ul>
            <button type="button" onClick={() => show(i + 1)} aria-label="Next review"><Icon name="arrow" /></button>
          </div>
          <p className="rv-count">{i + 1} of {list.length} written reviews</p>
        </div>
      </div>

      <SectionCta text="Want results like these? Book a free consultation." />

      <dialog ref={dialog} className="rv-full" aria-label="Full review" onClose={() => setFull(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {full && (
          <div>
            <button type="button" className="rv-x" onClick={() => dialog.current.close()} aria-label="Close review"><Icon name="close" /></button>
            <Stars />
            <p className="rv-text">{full[2]}</p>
            <Who name={full[0]} when={full[1]} />
          </div>
        )}
      </dialog>
    </section>
  );
}
