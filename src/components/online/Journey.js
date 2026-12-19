"use client";
import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";
import { site } from "@/lib/site";

const steps = [
  { title: "We talk", you: "Tell me your goals, your routine, your space and your equipment.", me: "I listen, and we decide on the free call whether it suits you.", video: "talk" },
  { title: "You get a plan", you: "Train around your own week, live with me if you want to.", me: "I write a programme that is yours, not a template.", img: "/photos/client-window.jpg", pos: "50% 40%" },
  { title: "We check in", you: "Tell me honestly how it went.", me: "I review it and adjust what comes next.", img: "/photos/nick-courtyard.jpg", pos: "62% 50%" },
];
const MS = 5000;

// Three tall pictures. The current step opens wide, its picture drifts closer and a bar times it out.
export default function Journey() {
  const { ref, step, play, still, go } = useAutoStep(steps.length, MS);
  const at = still ? 0 : step;
  return (
    <div className="hiw" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="hiw-head">
        <div>
          <p className="on-kicker">How it works</p>
          <h2 id="on-how-h">The same standard, <em>on screen.</em></h2>
        </div>
        <div className="hiw-cta">
          <EnquireButton train="online">Start with a free consultation <Icon name="arrow" size={18} /></EnquireButton>
          <a href={site.phoneHref}>or call {site.phoneDisplay}</a>
        </div>
      </div>

      <ol className="hiw-row">
        {steps.map((s, i) => (
          <li key={s.title} data-on={i === at} onMouseEnter={() => go(i)}>
            <div className="hiw-media">
              {s.video
                ? <VideoLoop name={s.video} label="Nick Kelly talking to camera" />
                : <Image src={s.img} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectPosition: s.pos }} />}
            </div>
            <button type="button" className="hiw-hit" onClick={() => go(i)} aria-label={`Step ${i + 1}: ${s.title}`} aria-pressed={i === at} />
            <span className="hiw-num" aria-hidden="true">0{i + 1}</span>
            <div className="hiw-body">
              <h3>{s.title}</h3>
              <dl>
                <div><dt>You</dt><dd>{s.you}</dd></div>
                <div><dt>Me</dt><dd>{s.me}</dd></div>
              </dl>
            </div>
            <i className="hiw-bar" key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
}
