"use client";
import useAutoStep from "../private/useAutoStep";

// A sunrise for "still ahead": the sun climbs through the ages, and at every one of them there is more to come.
const ages = [40, 50, 60, 70];
const at = (f, r = 170) => [200 - r * Math.cos(Math.PI * f), 205 - r * Math.sin(Math.PI * f)].map((n) => Math.round(n * 10) / 10);
const marks = ages.map((age, i) => ({ age, f: 0.14 + i * 0.24 }));
const ARC = "M30 205A170 170 0 0 1 370 205";

export default function Ahead() {
  const { ref, step, still } = useAutoStep(ages.length, 2600);
  const i = still ? 1 : step;
  const gone = marks[i].f * 100;
  return (
    <div className="ahead" ref={ref} aria-label="At 40, 50, 60 or 70, your strongest years can still be ahead of you" role="img">
      <svg viewBox="0 0 400 235" aria-hidden="true">
        <defs>
          <radialGradient id="ah-glow"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".95" /><stop offset=".35" stopColor="#ff7a6b" stopOpacity=".55" /><stop offset="1" stopColor="#ff7a6b" stopOpacity="0" /></radialGradient>
          <linearGradient id="ah-line" x1="0" x2="1"><stop offset="0" stopColor="#008cff" /><stop offset="1" stopColor="#ffb26b" /></linearGradient>
        </defs>
        {Array.from({ length: 25 }, (_, k) => { const [x1, y1] = at(k / 24, 182), [x2, y2] = at(k / 24, 192); return <path key={k} className="ah-tick" data-on={k / 24 <= marks[i].f} d={`M${x1} ${y1}L${x2} ${y2}`} />; })}
        <path className="ah-arc" d={ARC} />
        <path className="ah-gone" d={ARC} pathLength="100" style={{ strokeDashoffset: 100 - gone }} />
        {marks.map((m, k) => { const [x, y] = at(m.f); const [tx, ty] = at(m.f, 208); return (
          <g key={m.age} className="ah-mark" data-on={k <= i} data-now={k === i}><circle cx={x} cy={y} r="5" /><text x={tx} y={ty + 4}>{m.age}</text></g>
        ); })}
        <g className="ah-sun" style={{ offsetPath: `path("${ARC}")`, offsetDistance: `${gone}%` }}>
          <circle r="42" fill="url(#ah-glow)" />
          <circle className="ah-core" r="11" />
        </g>
        <path className="ah-horizon" d="M0 205H400" />
      </svg>
      <p aria-hidden="true"><small>At</small><b key={i}>{ages[i]}</b><em>still ahead.</em></p>
    </div>
  );
}
