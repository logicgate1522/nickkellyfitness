"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCms } from "@/components/cms/useCms";
import SectionCta from "@/components/SectionCta";
import { CTA } from "@/lib/cta";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import { Head } from "./Shared";

const HOLD = 5500;

// "How it works" on every area page: ONE shared block, "areas-how" (the same three steps everywhere). The words
// that name the place come from the page's own block as ready nodes: `sub` (under the heading), `arrive` (the third
// step's text), `door` (the last line of its panel) and, on a village page, `leaves` (the first line).
const defaults = {
  chatStrong: "Free",
  chatText: "15-minute chat",
  kicker: "How it works",
  title: "Three steps. ",
  titleEm: "No guesswork.",
  homeStrong: "At your home",
  homeText: "45-minute sessions",
  // cms-fixed-list: three steps, each with its own footage and panel
  cards: [
    { title: "A free 15-minute chat", text: "Tell me your goals and what a good week looks like. No obligation.", label: "Chat" },
    { title: "A plan around your home", text: "Strength, balance and mobility, shaped to your space and your pace.", label: "Plan" },
    { title: "I arrive with the kit", label: "Arrive" },
  ],
  callName: "Nick Kelly",
  callTag: "Free consultation",
  callTime: "15:00",
  goals: [{ name: "Strength", on: 1 }, { name: "Balance", on: 1 }, { name: "Mobility", on: 0 }, { name: "Confidence", on: 0 }],
  planImage: "/photos/client-garden-floor.jpg",
  planAlt: "",
  weekTitle: "Your week",
  weekRoom: "Living room",
  weekGarden: "Garden",
  week: [{ day: "Mon", text: "Strength", load: 78 }, { day: "Wed", text: "Balance and mobility", load: 62 }, { day: "Fri", text: "Full body", load: 90 }],
  weekLength: "45 min",
  kitImage: "/photos/kit-garden.jpg",
  kitAlt: "",
  leaves: "Leaves Axminster",
  leavesSub: "Everything loaded",
  kit: "Kettlebells · bands · TRX",
  kitSub: "Ready to set up",
  doorSub: "First rep, on time",
  ctaText: "Three simple steps, and the first is free.",
  cta: CTA,
};

// The section: heading, the three cards and (unless `cta` is false) the closing call to action.
export default function HowSection({ sub, arrive, door, leaves, cta = true }) {
  const { data, hidden, E, editButton, editMode } = useCms("areas-how", defaults, { label: "Area pages: how it works", shared: true });
  if (hidden) return null;
  return (
    <section className="ar-sec vl-hs" aria-labelledby="vl-how-h">
      {editButton}
      <div className="wrap">
        <div className="vl-hshead">
          <p className="vl-chip" data-a="up"><Icon name="chat" size={18} /><span><b><E.Text path="chatStrong" /></b><E.Text path="chatText" /></span></p>
          <Head mid id="vl-how-h" kicker={<E.Text path="kicker" />} title={<><E.Text path="title" /><em><E.Text path="titleEm" /></em></>}>{sub}</Head>
          <p className="vl-chip vl-chip-r" data-a="up"><Icon name="home" size={18} /><span><b><E.Text path="homeStrong" /></b><E.Text path="homeText" /></span></p>
        </div>
        <HowStory data={{ ...data, E, editMode }} arrive={arrive} door={door} leaves={leaves} />
        {cta ? <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} train="home" /> : null}
      </div>
    </section>
  );
}

// "How it works" as three full-height cards in one row. The chosen card opens wide to show its footage and one
// calm interface panel; the other two stay narrow beside it, so all three steps are always in view. It advances
// by itself, pauses only while off screen, and any card can be chosen.
function HowStory({ data, arrive, door, leaves }) {
  const { E } = data;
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
  const arriveSteps = [
    [leaves ?? <E.Text path="leaves" />, <E.Text path="leavesSub" />],
    [<E.Text path="kit" />, <E.Text path="kitSub" />],
    [door, <E.Text path="doorSub" />],
  ];
  const cards = [
    {
      text: <E.Text path="cards.0.text" />,
      media: <VideoLoop name="talk" className="vh-media" />,
      ui: (
        <div className="vh-ui vh-call">
          <div className="vs" style={{ "--d": 0.15 }}>
            <Image src="/images/nick-portrait.jpg" alt="" width={46} height={46} className="vh-av" />
            <span><b><E.Text path="callName" /></b><small><E.Text path="callTag" /></small></span>
            <em><E.Text path="callTime" /></em>
          </div>
          <div className="vh-clock vs" style={{ "--d": 0.35 }} aria-hidden="true"><i /></div>
          <ul className="vh-goals">
            {data.goals.map((g, k) => (
              <li key={k} className="vs" data-on={g.on ? 1 : 0} style={{ "--d": 0.8 + k * 0.3 }}>{g.on ? <Icon name="check" size={13} /> : null}<E.Text path={`goals.${k}.name`} /><E.Item path="goals" index={k} /></li>
            ))}
          </ul>
          <E.Add path="goals" label="Add goal" />
        </div>
      ),
    },
    {
      text: <E.Text path="cards.1.text" />,
      media: <><Image src={data.planImage} alt={data.planAlt} fill sizes="(max-width: 960px) 100vw, 60vw" className="vh-media" style={{ objectPosition: "50% 40%" }} /><E.Image path="planImage" /></>,
      ui: (
        <div className="vh-ui vh-week">
          <div className="vh-wtop vs" style={{ "--d": 0.15 }}><b><E.Text path="weekTitle" /></b><span><E.Text path="weekRoom" /></span><span><E.Text path="weekGarden" /></span></div>
          <ul>
            {data.week.map((w, k) => (
              <li key={k} className="vs" style={{ "--d": 0.45 + k * 0.45, "--w": `${w.load}%` }}>
                <strong><E.Text path={`week.${k}.day`} /></strong><span><b><E.Text path={`week.${k}.text`} /></b><small><E.Text path="weekLength" /></small></span><i aria-hidden="true"><u /></i><E.Item path="week" index={k} />
              </li>
            ))}
          </ul>
          <E.Add path="week" label="Add day" />
        </div>
      ),
    },
    {
      text: arrive,
      media: <><Image src={data.kitImage} alt={data.kitAlt} fill sizes="(max-width: 960px) 100vw, 60vw" className="vh-media" /><E.Image path="kitImage" /></>,
      ui: (
        <div className="vh-ui vh-arrive">
          <ol>
            {arriveSteps.map(([t, s], k) => (
              <li key={k} className="vs" style={{ "--d": 0.25 + k * 0.75 }}>
                <i aria-hidden="true">{k === 2 ? <Icon name="check" size={13} /> : null}</i>
                <span><b>{t}</b><small>{s}</small></span>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
  ];
  const title = (k) => <E.Text path={`cards.${k}.title`} />;
  const label = (k) => <E.Text path={`cards.${k}.label`} />;

  return (
    <div className="vh" ref={root} style={{ "--hold": `${HOLD}ms` }}>
      <ol className="vh-rail" aria-hidden="true">
        {cards.map((c, k) => (
          <li key={k} data-on={at === k} data-done={at > k} onClick={() => setAt(k)}>
            <span>0{k + 1}</span><b>{label(k)}</b><i><u key={`${k}-${at === k && run}`} data-run={at === k && run} /></i>
          </li>
        ))}
      </ol>
      <div className="vh-cards" role="tablist" aria-label="How it works">
        {cards.map((c, k) => (
          <article key={k} className="vh-card" data-on={at === k} onClick={() => setAt(k)}>
            <div className="vh-bg">{c.media}</div>
            <button type="button" role="tab" aria-selected={at === k} className="vh-head" onClick={() => setAt(k)}>
              <span className="vh-num">0{k + 1}</span>
              <span className="vh-title">{title(k)}</span>
            </button>
            <p className="vh-text">{c.text}</p>
            {at === k && c.ui}
          </article>
        ))}
      </div>
      {/* phones and tablets: the footage fills the section and the step reads from this block along the bottom */}
      <div className="vh-stage">
        <div className="vh-st-copy">
          <h3 className="vh-st-title" key={`h${at}`}>{title(at)}</h3>
          <p className="vh-st-text" key={`t${at}`}>{cards[at].text}</p>
        </div>
        <div className="vh-st-panel" key={`p${at}`}>{cards[at].ui}</div>
        <ol className="vh-tabs" role="tablist" aria-label="Choose a step">
          {cards.map((c, k) => (
            <li key={k}>
              <button type="button" role="tab" aria-selected={at === k} data-on={at === k} data-done={at > k} onClick={() => setAt(k)}>
                <span>0{k + 1}</span><b>{label(k)}</b><i><u key={`${k}-${at === k && run}`} data-run={at === k && run} /></i>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
