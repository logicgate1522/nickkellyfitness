"use client";
import { useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";

// Each programme has its own clip of Nick: setting up, then pulling, then pressing overhead.
const plans = [
  { name: "Awaken", gains: ["A first routine", "Momentum", "Confidence"], video: "bands", shows: "Nick setting up resistance bands by the sea", days: 30, text: "Establish momentum. A first routine, and the confidence to keep going." },
  { name: "Evolve", gains: ["Consistency", "Stronger habits", "Progress that lasts"], video: "bandpull", shows: "Nick pulling resistance bands by the sea", days: 60, text: "Develop consistency. Strengthen the habits that make progress last." },
  { name: "Transform", gains: ["Sustainable change", "Closer personal support"], video: "kettlebell", shows: "Nick pressing kettlebells overhead on the beach", days: 90, text: "Sustainable change, with longer and closer personal support." },
];

// The roadmap shows what each stage adds, so it is clear that a longer programme builds on the shorter one.
export default function Plan() {
  const [pick, setPick] = useState(null);
  const { ref, step } = useAutoStep(3, 3600);
  const i = pick ?? step;
  const p = plans[i];
  return (
    <div className="plan" ref={ref}>
      <div className="plan-film">
        {plans.map((o, k) => (
          <figure key={o.name} data-on={k === i} aria-hidden={k !== i}>
            <VideoLoop name={o.video} label={o.shows} />
          </figure>
        ))}
        <p aria-hidden="true"><i />{p.name} · {p.days} days</p>
      </div>
      <div className="plan-board">
        <p className="plan-count" aria-live="polite"><strong key={p.days}>{p.days}</strong><span>days of coaching<br /><b>{p.name}</b></span></p>
        <ol className="plan-road">
          {plans.map((o, k) => (
            <li key={o.name} data-on={k <= i} data-now={k === i} style={{ "--k": k }}>
              <span className="plan-node" aria-hidden="true">{k < i ? <Icon name="check" size={16} /> : o.days}</span>
              <p><b>Day {o.days}</b><small>{k <= i ? "Included" : `With ${o.name}`}</small></p>
              <ul>{o.gains.map((g, j) => <li key={g} style={{ "--j": j }}>{g}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
      <div className="plan-cards">
        {plans.map((o, k) => (
          <button key={o.name} type="button" aria-pressed={k === i} onClick={() => setPick(k)}>
            <span className="plan-bars" aria-hidden="true">{[0, 1, 2].map((b) => <i key={b} data-on={b <= k} />)}</span>
            <b>{o.name} · {o.days} days</b>
            <small>{o.text}</small>
          </button>
        ))}
        <EnquireButton className="x-btn x-btn-primary" service={`${p.name} ${p.days}`}>Talk to Nick about {p.name} <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </div>
  );
}
