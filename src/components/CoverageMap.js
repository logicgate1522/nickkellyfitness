"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { hubFor, places, towns } from "@/lib/areas";

// All 74 places drawn as one connected network: villages join their nearest town, towns join Axminster.
const hub = places.find((p) => p.slug === "axminster");
const LNG0 = -3.68, LNG1 = -2.4, LAT0 = 51.06, LAT1 = 50.62, KX = 0.633;
const SCALE = 1000 / ((LNG1 - LNG0) * KX);
const H = Math.round((LAT0 - LAT1) * SCALE);
const proj = (p) => [Math.round((p.lng - LNG0) * KX * SCALE), Math.round((LAT0 - p.lat) * SCALE)];
const miles = (a, b) => {
  const R = 3958.8, rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export const regionLabels = { "east-devon": "East Devon", "west-dorset": "West Dorset", "south-somerset": "South Somerset", exeter: "Exeter" };
export const regionCounts = places.reduce((m, p) => ({ ...m, [p.region]: (m[p.region] || 0) + 1 }), {});

export default function CoverageMap({ active, onActive, selected, onSelect, region = "all", compact = false, className = "" }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const nodes = useMemo(() => places.map((p) => ({ ...p, xy: proj(p), town: !!towns[p.slug], main: towns[p.slug]?.tier === 1 || p.slug === "axminster" })), []);
  const [hx, hy] = proj(hub);
  const edges = useMemo(() => nodes.filter((n) => n.slug !== "axminster").map((n) => {
    const to = n.town ? hub : hubFor(n);
    const [x2, y2] = proj(to);
    return { id: n.slug, from: n.xy, to: [x2, y2], town: n.town, region: n.region, hubSlug: to.slug };
  }), [nodes]);
  const cur = nodes.find((n) => n.slug === (active || selected));
  const dim = (n) => region !== "all" && n.region !== region && n.slug !== "axminster";

  return (
    <div ref={ref} className={`mp${compact ? " mp-compact" : ""} ${className}`} data-on={on}>
      <svg viewBox={`0 0 1000 ${H}`} role="group" aria-label="Map of the 74 towns and villages Nick covers, all connected to Axminster" preserveAspectRatio="xMidYMid meet">
        <defs><radialGradient id="mp-glow"><stop offset="0" stopColor="#008cff" stopOpacity=".55" /><stop offset="1" stopColor="#008cff" stopOpacity="0" /></radialGradient></defs>
        <circle className="mp-glow" cx={hx} cy={hy} r="360" fill="url(#mp-glow)" />
        <circle className="mp-ring" cx={hx} cy={hy} r="430" />
        <circle className="mp-ring mp-ring-in" cx={hx} cy={hy} r="215" />
        <text className="mp-ring-label" x={hx} y={hy - 436}>about 45 minutes</text>
        <g className="mp-edges">
          {edges.map((e, i) => (
            <path key={e.id} className="mp-edge" data-town={e.town} data-dim={region !== "all" && e.region !== region} d={`M${e.from[0]} ${e.from[1]}L${e.to[0]} ${e.to[1]}`} pathLength="100" style={{ "--d": `${(i % 14) * 55}ms` }} data-hot={cur && (e.id === cur.slug || e.hubSlug === cur.slug)} />
          ))}
        </g>
        {on && edges.filter((e) => e.town && ["exeter", "taunton", "dorchester", "yeovil", "bridport", "honiton"].includes(e.id)).map((e, i) => (
          <circle key={e.id} className="mp-pulse" r="4"><animateMotion dur={`${3.4 + i * 0.5}s`} begin={`${i * 0.6}s`} repeatCount="indefinite" path={`M${e.to[0]} ${e.to[1]}L${e.from[0]} ${e.from[1]}`} /></circle>
        ))}
        <g className="mp-nodes">
          {nodes.map((n) => {
            const isCur = cur?.slug === n.slug;
            return (
              <g key={n.slug} className="mp-node" data-region={n.region} data-town={n.town} data-main={n.main} data-dim={dim(n)} data-active={isCur} data-sel={selected === n.slug} transform={`translate(${n.xy[0]} ${n.xy[1]})`} tabIndex={0} role="button" aria-label={`${n.name}, ${regionLabels[n.region]}`} aria-pressed={selected === n.slug}
                onMouseEnter={() => onActive?.(n.slug)} onMouseLeave={() => onActive?.(null)} onFocus={() => onActive?.(n.slug)} onBlur={() => onActive?.(null)} onClick={() => onSelect?.(n)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect?.(n))}>
                <circle className="mp-hit" r="16" />
                {n.slug === "axminster" && <circle className="mp-home" r="20" />}
                <circle className="mp-dot" r={n.slug === "axminster" ? 11 : n.town ? 7 : 4.5} />
                {(n.main || isCur) && <text className="mp-label" y={n.slug === "axminster" ? 34 : -13}>{n.name}</text>}
              </g>
            );
          })}
        </g>
      </svg>
      <div className="mp-readout" aria-live="polite">
        {cur ? <><strong>{cur.name}</strong><span>{regionLabels[cur.region]}{cur.slug === "axminster" ? " · Nick's home base" : ` · about ${Math.max(1, Math.round(miles(hub, cur)))} miles from Axminster`}</span></> : <span>Hover or tap any place</span>}
      </div>
    </div>
  );
}
