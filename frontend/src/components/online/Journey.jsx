"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";

// /online-personal-training, "How it works" (block "online-journey"). A step with no picture shows the clip of me
// talking; the picture crop stays in code, by position.
const POS = ["50% 50%", "50% 40%", "62% 50%"];
const defaults = {
  kicker: "How it works",
  title: "A plan built for you,",
  titleEm: "wherever you are.",
  cta: CTA,
  youLabel: "You",
  meLabel: "Me",
  steps: [
    { title: "We talk", you: "Tell me your goals, your routine, your space and your equipment.", me: "I listen, and we decide on the free call whether it suits you.", image: "", imageAlt: "" },
    { title: "You get a plan", you: "Follow it around your own week, at your own pace.", me: "I write a programme that is yours, not a template.", image: "/photos/client-window.jpg", imageAlt: "" },
    { title: "We check in", you: "Tell me honestly how it went.", me: "I review it and adjust what comes next.", image: "/photos/coast-press.jpg", imageAlt: "" },
  ],
};
const MS = 5000;

// Three tall pictures. The current step opens wide, its picture drifts closer and a bar times it out.
export default function Journey() {
  const { data, hidden, E, editButton, editMode } = useCms("online-journey", defaults, { label: "Online coaching: how it works" });
  const steps = data.steps;
  const { ref, step, play, still, go } = useAutoStep(steps.length, MS);
  const at = still ? 0 : step;
  const row = useRef(null);
  const auto = useRef(0);
  // On phones and tablets the three steps sit in a swipeable row: each step slides into view on its own, and swiping picks one.
  useEffect(() => {
    const el = row.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    const li = el.children[at];
    if (!li) return;
    auto.current = Date.now();
    el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  }, [at, still]);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    let t;
    const settle = () => {
      if (el.scrollWidth <= el.clientWidth + 4 || Date.now() - auto.current < 900) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      [...el.children].forEach((c, i) => { if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(el.children[best].offsetLeft + el.children[best].offsetWidth / 2 - mid)) best = i; });
      go(best);
    };
    const onScroll = () => { clearTimeout(t); t = setTimeout(settle, 160); };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); el.removeEventListener("scroll", onScroll); };
  }, [go]);
  if (hidden) return null;
  return (
    <section className="on-sec pg2-sec" aria-labelledby="on-how-h">
      {editButton}
      <div className="wrap">
        <div className="hiw" ref={ref} style={{ "--ms": `${MS}ms` }}>
          <div className="hiw-head">
            <div>
              <p className="on-kicker"><E.Text path="kicker" /></p>
              <h2 id="on-how-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
            </div>
            <div className="hiw-cta">
              <EnquireButton train="online"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </div>

          <ol className="hiw-row" ref={row}>
            {steps.map((s, i) => (
              <li key={i} data-on={i === at} onMouseEnter={() => go(i)}>
                <div className="hiw-media">
                  {s.image
                    ? <><Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectPosition: POS[i] || POS[0] }} /><E.Image path={`steps.${i}.image`} /></>
                    : <VideoLoop name="talk" label="Nick Kelly talking to camera" />}
                </div>
                {/* the whole-card hit area would cover the words while editing (R30): editors pick a step by hovering */}
                {editMode ? null : <button type="button" className="hiw-hit" onClick={() => go(i)} aria-label={`Step ${i + 1}: ${s.title}`} aria-pressed={i === at} />}
                <span className="hiw-num" aria-hidden="true">0{i + 1}</span>
                <div className="hiw-body">
                  <h3><E.Text path={`steps.${i}.title`} /></h3>
                  <dl>
                    <div><dt><E.Text path="youLabel" /></dt><dd><E.Text path={`steps.${i}.you`} /></dd></div>
                    <div><dt><E.Text path="meLabel" /></dt><dd><E.Text path={`steps.${i}.me`} /></dd></div>
                  </dl>
                  <E.Item path="steps" index={i} />
                </div>
                <i className="hiw-bar" key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
              </li>
            ))}
          </ol>
          <E.Add path="steps" label="Add step" />
        </div>
      </div>
    </section>
  );
}
