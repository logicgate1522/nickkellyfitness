"use client";
import useAutoStep from "./useAutoStep";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { steps } from "@/lib/content";

const MS = 1600;
const plates = [[150, 26, 150], [120, 24, 128], [94, 22, 106], [72, 18, 84]]; // x, width, height (left side)

// Getting started, as a lift: each step loads a pair of plates, then the whole bar goes overhead.
export default function LoadBar() {
  const { ref, step, play } = useAutoStep(steps.length + 1, MS); // the extra stage is the lift
  const lift = step === steps.length;
  return (
    <section className="pt-sec pt-load" ref={ref} aria-labelledby="pt-load-h">
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker">How to get started</p>
          <h2 id="pt-load-h">Load the bar, <em>one step at a time.</em></h2>
        </div>

        <svg className="pt-bar" viewBox="0 0 700 380" data-lift={lift} data-play={play} aria-hidden="true">
          <path className="floor" d="M40 372h620" />
          <g className="lifter low"><circle cx="350" cy="222" r="21" /><path d="M350 244v50M350 294l-42 22 18 52M350 294l42 22-18 52M350 254l-60 41M350 254l60 41" /></g>
          <g className="lifter high"><circle cx="350" cy="150" r="21" /><path d="M350 173v95M350 268l-30 50-6 50M350 268l30 50 6 50M350 188l-50-40-8-73M350 188l50-40 8-73" /></g>
          <g className="weight">
            <rect className="rod" x="20" y="291" width="660" height="8" rx="4" />
            <rect className="collar" x="178" y="279" width="10" height="32" rx="3" />
            <rect className="collar" x="512" y="279" width="10" height="32" rx="3" />
            {plates.map(([x, w, h], i) => (
              <g key={x} data-on={i <= step}>
                <rect className="pl l" x={x} y={295 - h / 2} width={w} height={h} rx="7" />
                <rect className="pl r" x={700 - x - w} y={295 - h / 2} width={w} height={h} rx="7" />
              </g>
            ))}
          </g>
          {lift && (
            <g className="burst">
              {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0-46v-22" transform={`translate(350 110) rotate(${i * 30})`} />)}
            </g>
          )}
        </svg>

        <ol className="pt-sets">
          {steps.map(([t, d], i) => (
            <li key={t} data-on={i <= step} data-now={i === Math.min(step, steps.length - 1)}>
              <span>Step {i + 1}</span><h3>{t}</h3><p>{d}</p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
            </li>
          ))}
        </ol>
        <EnquireButton className="x-btn x-btn-primary" train="home">Start with a free call <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </section>
  );
}
