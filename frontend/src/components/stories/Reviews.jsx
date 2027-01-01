"use client";
import { useEffect, useRef, useState } from "react";

import { useCms } from "@/components/cms/useCms";
import { GOOGLE_REVIEWS, googleReviewsDefaults as defaults } from "@/lib/blocks/googleReviews";
import SectionCta from "../SectionCta";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

// Every written Google review (block "google-reviews", shared). Topics are matched on the reviewers' own words:
// the words each filter looks for stay in code, by position; the filter labels are the block's.
const TOPIC_TESTS = [/./, /confiden|nervous|comfortable|believe|doubt/i, /result|strength|stronger|weight|progress|difference|fitter/i, /knowledg|experience|professional|knows/i, /home|house|barn|equipment/i];
const MS = 7000;
// offers "Read the full review" only when the card has actually cut the text off
const fit = (p) => {
  if (!p) return;
  const check = () => { p.closest("figure").dataset.cut = p.scrollHeight > p.clientHeight + 2; };
  const watch = new ResizeObserver(check);
  watch.observe(p);
  return () => watch.disconnect();
};
const Stars = () => <span className="rv-stars" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((_, n) => <Icon key={n} name="star" size={18} />)}</span>;
// `name` is the reviewer's name (for the initial); `who`, `source` and `when` are the block's words (nodes).
const Who = ({ name, who, source, when }) => (
  <p className="rv-who"><i aria-hidden="true">{String(name || " ")[0].toUpperCase()}</i><span><b>{who}</b><small>{source} · {when}</small></span></p>
);

export default function Reviews() {
  const { data, hidden, E, editButton } = useCms(GOOGLE_REVIEWS, defaults, { label: "Google reviews (site-wide)", shared: true });
  const dialog = useRef(null);
  const strip = useRef(null);
  const [topic, setTopic] = useState(0);
  const [full, setFull] = useState(null); // the index (in data.reviews) of the review open in the pop-up
  const [held, setHeld] = useState(false);
  const [chosen, setChosen] = useState(false);
  const test = TOPIC_TESTS[topic] || TOPIC_TESTS[0];
  const list = data.reviews.map((r, n) => ({ ...r, n })).filter((r) => test.test(r.text || ""));
  // reading (pointer or keyboard on the stage, or the pop-up) holds the current review
  const { ref, step, play, still, go } = useAutoStep(Math.max(list.length, 1), held || full !== null ? 1e9 : MS);
  const i = still && !chosen ? 0 : step % Math.max(list.length, 1);
  const cur = list[i] || { name: "", when: "", text: "", n: 0 };
  const running = play && !held && full === null;

  const show = (n) => { setChosen(true); go((n + list.length) % list.length); };
  const pick = (t) => { setTopic(t); setChosen(true); go(0); };
  // keep the current face in view within its own strip, without moving the page
  useEffect(() => {
    const el = strip.current;
    const face = el?.children[i];
    if (!face) return;
    el.scrollTo({ left: face.offsetLeft - el.clientWidth / 2 + face.offsetWidth / 2, behavior: "smooth" });
  }, [i, topic]);
  if (hidden) return null;
  const r = (n, key) => `reviews.${n}.${key}`;

  return (
    <section className="rv" aria-labelledby="rv-h" ref={ref} data-play={play}>
      {editButton}
      <div className="wrap rv-grid">
        <header className="rv-side">
          <div className="rv-seal">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="88" />
              <circle cx="100" cy="100" r="88" className="rv-arc" pathLength="100" />
              <circle cx="100" cy="100" r="74" className="rv-ticks" />
            </svg>
            <p><b><E.Text path="rating" /></b><Stars /></p>
          </div>
          <h2 id="rv-h"><E.Text path="count" /> <span><E.Text path="countWord" /></span> <E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <div className="rv-topics" role="group" aria-label="Show reviews that mention">
            {data.topics.map((t, k) => <button key={k} type="button" aria-pressed={k === topic} onClick={() => pick(k)}><E.Text path={`topics.${k}`} /></button>)}
          </div>
          <a href={data.href} target="_blank" rel="noopener noreferrer"><E.Text path="link" /><E.Link path="href" /> <Icon name="arrow" size={16} /></a>
        </header>

        <div className="rv-main">
          <div className="rv-deck" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <figure className="rv-card" key={`${topic}-${i}`}>
              <span className="rv-mark" aria-hidden="true">&rdquo;</span>
              <Stars />
              <blockquote data-size={cur.text.length < 90 ? "xl" : cur.text.length < 200 ? "l" : "m"}><p ref={fit}><E.Text path={r(cur.n, "text")} /></p></blockquote>
              <button type="button" className="rv-read" onClick={() => { setFull(cur.n); dialog.current.showModal(); }}><E.Text path="readFull" /></button>
              <figcaption><Who name={cur.name} who={<E.Text path={r(cur.n, "name")} />} source={<E.Text path="source" />} when={<E.Text path={r(cur.n, "when")} />} /></figcaption>
              <span className="rv-time" data-on={running} style={{ "--ms": `${MS}ms` }} aria-hidden="true" />
              <E.Item path="reviews" index={cur.n} />
            </figure>
            <E.Add path="reviews" label="Add review" />
          </div>

          <div className="rv-nav">
            <button type="button" onClick={() => show(i - 1)} aria-label="Previous review"><Icon name="back" /></button>
            <ul ref={strip}>
              {list.map((x, k) => (
                <li key={k}><button type="button" aria-current={k === i} aria-label={`Review by ${x.name}`} onClick={() => show(k)}>{String(x.name || " ")[0].toUpperCase()}</button></li>
              ))}
            </ul>
            <button type="button" onClick={() => show(i + 1)} aria-label="Next review"><Icon name="arrow" /></button>
          </div>
          <p className="rv-count">{i + 1} <E.Text path="countOf" /> {list.length} <E.Text path="countTail" /></p>
        </div>
      </div>

      <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} />

      <dialog ref={dialog} className="rv-full" aria-label="Full review" onClose={() => setFull(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {full !== null && data.reviews[full] ? (
          <div>
            <button type="button" className="rv-x" onClick={() => dialog.current.close()} aria-label="Close review"><Icon name="close" /></button>
            <Stars />
            <p className="rv-text"><E.Text path={r(full, "text")} multiline /></p>
            <Who name={data.reviews[full].name} who={<E.Text path={r(full, "name")} />} source={<E.Text path="source" />} when={<E.Text path={r(full, "when")} />} />
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
