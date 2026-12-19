"use client";
import { useState } from "react";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const plans = [
  { name: "Awaken", days: 30, text: "Establish momentum. A first routine, and the confidence to keep going." },
  { name: "Build", days: 60, text: "Develop consistency. Strengthen the habits that make progress last." },
  { name: "Transform", days: 90, text: "Sustainable change, with longer and closer personal support." },
];

// Ninety squares, one for each day. They fill to 30, 60 and 90 so the length of each programme can be seen.
export default function Plan() {
  const [pick, setPick] = useState(null);
  const { ref, step } = useAutoStep(3, 3600);
  const i = pick ?? step;
  const p = plans[i];
  return (
    <div className="plan" ref={ref}>
      <div className="plan-board">
        <p className="plan-count" aria-live="polite"><strong key={p.days}>{p.days}</strong><span>days of coaching<br /><b>{p.name}</b></span></p>
        <div className="plan-days" aria-hidden="true">
          {Array.from({ length: 90 }, (_, d) => <i key={d} data-on={d < p.days} data-flag={(d + 1) % 30 === 0} style={{ "--d": d % 30 }} />)}
        </div>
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
