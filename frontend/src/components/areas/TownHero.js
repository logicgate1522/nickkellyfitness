"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { areaPath } from "@/lib/areas";

const CX = 380, CY = 350, R = 330, R0 = 92, PERIOD = 10; // viewBox centre; seconds for one sweep

// Lay the places out like blips on a radar: true compass bearing, true distance, with just enough spreading
// so no two labels sit on top of each other.
function place(items) {
  const maxM = Math.max(...items.map((i) => i.miles), 1);
  const step = Math.max(1, Math.ceil(maxM / 3));
  const scale = step * 3;
  const sep = Math.min(46, 350 / Math.max(items.length, 1));
  const sorted = [...items].sort((a, b) => a.bearing - b.bearing).map((i) => ({ ...i, b: i.bearing }));
  for (let k = 1; k < sorted.length; k++) if (sorted[k].b - sorted[k - 1].b < sep) sorted[k].b = sorted[k - 1].b + sep;
  if (sorted.length > 1) {
    const drift = (sorted.reduce((m, p) => m + p.b, 0) - sorted.reduce((m, p) => m + p.bearing, 0)) / sorted.length;
    sorted.forEach((p) => { p.b -= drift * 0.9; });
  }
  const nodes = sorted.map((p, k) => {
    const r = R0 + (R - 70 - R0) * Math.min(1, p.miles / scale) + (k % 2 ? 16 : 0);
    const a = (p.b * Math.PI) / 180;
    return { ...p, x: +(CX + Math.sin(a) * r).toFixed(2), y: +(CY - Math.cos(a) * r).toFixed(2), r, t: +((((p.b % 360) + 360) % 360) / 360 * PERIOD).toFixed(3) };
  });
  return { nodes, step, rings: [1, 2, 3].map((k) => ({ r: R0 + (R - 70 - R0) * (k / 3), label: `${step * k} mi` })) };
}

// Villages are covered through their nearest town page, so they are listed but not linked.
function NoLink({ href, children, ...rest }) {
  return <span tabIndex={0} {...rest}>{children}</span>;
}
// The same, for markers drawn inside the SVG radar.
function NoLinkSvg({ href, children, ...rest }) {
  return <g tabIndex={0} {...rest}>{children}</g>;
}

export default function TownHero({ town, items, kind }) {
  const [on, setOn] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => { const f = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(f); }, []);
  const { nodes, rings } = useMemo(() => place(items), [items]);
  const El = kind === "villages" ? NoLink : Link;
  const SvgEl = kind === "villages" ? NoLinkSvg : Link;
  const word = kind === "villages" ? "villages" : "nearby towns";

  return (
    <figure className="thr" data-in={String(on)}>
      <div className="th-stage">
        <div className="th-sweep" aria-hidden="true" style={{ "--p": `${PERIOD}s` }} />
        <svg className="th-svg" viewBox="0 0 760 700" role="group" aria-label={`${town.name} and the ${word} Nick covers around it`}>
          <defs>
            <radialGradient id="thc-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#008cff" stopOpacity=".5" /><stop offset="1" stopColor="#008cff" stopOpacity="0" /></radialGradient>
          </defs>
          <clipPath id="thc-clip"><circle cx={CX} cy={CY} r={R} /></clipPath>
          <circle cx={CX} cy={CY} r={R} className="th-outer" pathLength="1" />
          <g clipPath="url(#thc-clip)" className="th-streets" aria-hidden="true">
            {Array.from({ length: 13 }, (_, k) => <line key={`a${k}`} x1={CX - R} x2={CX + R} y1={CY - R + k * 55} y2={CY - R + k * 55 + 90} />)}
            {Array.from({ length: 13 }, (_, k) => <line key={`b${k}`} y1={CY - R} y2={CY + R} x1={CX - R + k * 55} x2={CX - R + k * 55 - 60} />)}
          </g>
          <g aria-hidden="true">
            {nodes.map((n, k) => {
              const d = `M${CX} ${CY} Q${((CX + n.x) / 2 - (n.y - CY) * 0.14).toFixed(1)} ${((CY + n.y) / 2 + (n.x - CX) * 0.14).toFixed(1)} ${n.x} ${n.y}`;
              return (
                <g key={n.slug} className="th-road" style={{ "--k": k }} data-active={active === n.slug}>
                  <path d={d} className="th-road-bed" />
                  <path d={d} className="th-road-line" pathLength="1" />
                  <circle r="4.5" className="th-car" opacity="0"><set attributeName="opacity" to="1" begin={`${1.6 + k * 0.45}s`} fill="freeze" /><animateMotion dur={`${5 + (k % 3)}s`} begin={`${1.6 + k * 0.45}s`} repeatCount="indefinite" path={d} /></circle>
                </g>
              );
            })}
          </g>
          {Array.from({ length: 72 }, (_, k) => {
            const a = (k * 5 * Math.PI) / 180, big = k % 6 === 0, r1 = big ? R - 14 : R - 7;
            return <line key={k} x1={(CX + Math.sin(a) * r1).toFixed(2)} y1={(CY - Math.cos(a) * r1).toFixed(2)} x2={(CX + Math.sin(a) * R).toFixed(2)} y2={(CY - Math.cos(a) * R).toFixed(2)} className={`th-tick${big ? " is-big" : ""}`} />;
          })}
          {[["N", 0, -R - 14], ["E", R + 16, 6], ["S", 0, R + 26], ["W", -R - 16, 6]].map(([l, dx, dy]) => <text key={l} x={CX + dx} y={CY + dy} textAnchor="middle" className="th-cardinal">{l}</text>)}
          <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} className="th-axis" />
          <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} className="th-axis" />
          {rings.map((g, k) => (
            <g key={g.label} style={{ "--k": k }}>
              <circle cx={CX} cy={CY} r={g.r} className="th-ring" pathLength="1" />
              <text x={CX + 6} y={CY - g.r - 6} className="th-mi">{g.label}</text>
            </g>
          ))}
          {nodes.map((n, k) => {
            const right = n.x >= CX;
            return (
              <SvgEl key={n.slug} href={areaPath(n.slug)} className="th-node" data-active={active === n.slug} aria-label={`${n.name}, ${n.miles.toFixed(1)} miles from ${town.name}`}
                onMouseEnter={() => setActive(n.slug)} onMouseLeave={() => setActive("")} onFocus={() => setActive(n.slug)} onBlur={() => setActive("")}>
                <g transform={`translate(${n.x} ${n.y})`} style={{ "--k": k, "--t": `${n.t}s` }}>
                  <circle r="26" className="th-hit" />
                  <circle r="9" className="th-ping" />
                  <circle r="8" className="th-dot" />
                  <text x={right ? 18 : -18} y="-1" textAnchor={right ? "start" : "end"} className="th-lab">{n.name}</text>
                  <text x={right ? 18 : -18} y="15" textAnchor={right ? "start" : "end"} className="th-sub">{n.miles < 1 ? "under 1 mi" : `${n.miles.toFixed(1)} mi`}</text>
                </g>
              </SvgEl>
            );
          })}
          <circle cx={CX} cy={CY} r="70" fill="url(#thc-glow)" />
          <g className="thc-g" transform={`translate(${CX} ${CY})`}>
            <circle r="16" className="th-pulse" /><circle r="16" className="th-pulse th-pulse2" />
            <circle r="15" className="thc-ring" /><circle r="5" className="thc-dot" />
            <text y="40" textAnchor="middle" className="th-town">{town.name}</text>
          </g>
        </svg>
      </div>
      <figcaption>
        <ul className="th-chips" aria-label={`${kind === "villages" ? "Villages" : "Nearby towns"} around ${town.name}`}>
          {nodes.map((n) => (
            <li key={n.slug}>
              <El href={areaPath(n.slug)} data-active={active === n.slug} onMouseEnter={() => setActive(n.slug)} onMouseLeave={() => setActive("")} onFocus={() => setActive(n.slug)} onBlur={() => setActive("")}>{n.name}</El>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
