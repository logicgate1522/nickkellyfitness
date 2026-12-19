"use client";
import { useState } from "react";
import useAutoStep from "./private/useAutoStep";

// A winding road running left to right, with the county filters as milestones along it.
// Nick's van drives from one to the next until the visitor picks one.
const ROAD = "M0 170H50C100 170 100 100 150 100S200 170 250 170S300 100 350 100S400 170 450 170H500";
// [x, y on the road, how far along the road that is (%)], in the order of the filters
const stops = [[50, 170, 8.18], [150, 100, 29.09], [250, 170, 50.0], [350, 100, 70.91], [450, 170, 91.82]];

export default function RegionRoad({ tabs, region, onPick }) {
  const [picked, setPicked] = useState(false);
  const { ref, step } = useAutoStep(tabs.length, 2400);
  const chosen = tabs.findIndex(([id]) => id === region);
  const at = picked || chosen > 0 ? chosen : step;
  const gone = stops[at][2];
  return (
    <div className="rr" ref={ref}>
      <svg viewBox="0 0 500 270" aria-hidden="true">
        <path className="rr-verge" d={ROAD} />
        <path className="rr-tar" d={ROAD} />
        <path className="rr-gone" d={ROAD} pathLength="100" style={{ strokeDashoffset: 100 - gone }} />
        <path className="rr-lane" d={ROAD} />
        {stops.map(([x, y], i) => (
          <g key={x} className="rr-post" data-at={i === at}>
            <path d={`M${x} ${y}V${y === 170 ? 196 : 74}`} />
            <circle cx={x} cy={y} r="7" />
          </g>
        ))}
        <g className="rr-van" style={{ offsetPath: `path("${ROAD}")`, offsetDistance: `${gone}%` }}>
          <g transform="translate(-30 -34)">
            <path className="rr-body" d="M2 4h36v26H2zM40 11h10l11 11v8H40z" />
            <path className="rr-glass" d="M44 15h5l7 7H44z" />
            <path className="rr-stripe" d="M2 23h36" />
            <text x="20" y="19">NK</text>
            {[15, 49].map((x) => <g key={x} transform={`translate(${x} 30)`}><circle r="6" /><path d="M-3 0h6M0 -3v6" /></g>)}
          </g>
        </g>
      </svg>
      <div className="rr-stops" role="tablist" aria-label="Region">
        {tabs.map(([id, name, count], i) => (
          <button key={id} type="button" role="tab" aria-selected={region === id} data-at={i === at} data-side={stops[i][1] === 170 ? "below" : "above"}
            style={{ left: `${stops[i][0] / 5}%` }} onClick={() => { setPicked(true); onPick(id); }}>
            <b>{count}</b>
            <span>{id === "all" ? "All towns" : name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
