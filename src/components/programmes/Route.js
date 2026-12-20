"use client";
import useAutoStep from "../private/useAutoStep";
import { steps } from "@/lib/content";

// A drawing for each step, readable without the words.
const scenes = [
  // a phone call: two voices
  <g key="talk"><rect x="72" y="12" width="56" height="106" rx="12" /><path d="M90 22h20" /><g className="pg-say"><path className="pg-fill" d="M14 30h54v30H40l-12 12V60H14z" /></g><g className="pg-say pg-late"><path className="pg-hot" d="M132 62h54v30h-14v12l-12-12h-28z" /></g></g>,
  // a plan being written
  <g key="plan"><rect x="52" y="16" width="96" height="104" rx="12" /><rect className="pg-fill" x="80" y="8" width="40" height="16" rx="8" />{[44, 68, 92].map((y, i) => <g key={y} style={{ "--d": `${i * 0.35}s` }}><path className="pg-write pg-tick" pathLength="100" d={`M66 ${y}l7 7 12-13`} /><path className="pg-write" pathLength="100" d={`M96 ${y}h${[38, 28, 34][i]}`} /></g>)}</g>,
  // training: a kettlebell swinging
  <g key="train"><path className="pg-floor" d="M30 118h140" /><g className="pg-swing"><path d="M100 14v34" /><path d="M84 64c-6-24 38-24 32 0" /><circle className="pg-fill" cx="100" cy="82" r="27" /></g><path className="pg-motion pg-tick" d="M46 78q4 18 18 28M154 78q-4 18-18 28" /></g>,
  // results: it keeps rising
  <g key="grow">{[[36, 90], [74, 72], [112, 52], [150, 30]].map(([x, y], i) => <rect key={x} className="pg-bar pg-fill" style={{ "--d": `${i * 0.2}s` }} x={x} y={y} width="24" height={118 - y} rx="6" />)}<path className="pg-write pg-tick" pathLength="100" d="M34 66L78 46l34 4 58-38M148 10l24 0 0 24" /></g>,
];
// one heartbeat over the middle of each card
const beat = `M0 30${[150, 450, 750, 1050].map((x) => `H${x - 45}l12-10 12 24 16-42 16 50 12-30 10 8`).join("")}H1200`;
const MS = 2600;

export default function Route() {
  const { ref, step, still, go } = useAutoStep(steps.length, MS, 0.3);
  const at = still ? steps.length - 1 : step;
  return (
    <div className="pg-route" ref={ref}>
      <svg className="pg-pulse" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path d={beat} />
        <path className="pg-live" d={beat} style={{ clipPath: `inset(-20px ${100 - (at * 25 + 16)}% -20px 0)` }} />
      </svg>
      <ol>
        {steps.map(([title, text], i) => (
          <li key={title} data-on={i === at} data-done={i <= at} onMouseEnter={() => go(i)}>
            <span className="pg-num" aria-hidden="true">{i + 1}</span>
            <svg className="pg-scene" viewBox="0 0 200 130" aria-hidden="true">{scenes[i]}</svg>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
