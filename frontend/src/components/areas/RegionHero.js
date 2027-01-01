"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { areaPath } from "@/lib/areas";
import { COAST } from "@/lib/geo";

const VW = 760, VH = 620, KX = 0.633, TOUR = 2600;

const hullOf = (pts) => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list) => list.reduce((h, q) => { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); return h; }, []);
  const lo = build(p), up = build([...p].reverse());
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

// The region drawn from the real positions of its places: the coast, a glowing outline round everywhere I cover, the towns as
// big links and the villages as small dots. A route from the Axminster base lights up to each town in turn.
function build(towns, villages, base) {
  const all = [...towns, ...villages, base];
  const lng = all.map((p) => p.lng), lat = all.map((p) => p.lat);
  const minLng = Math.min(...lng), maxLat = Math.max(...lat);
  const xs = (Math.max(...lng) - minLng) * KX, ys = maxLat - Math.min(...lat);
  const k = Math.min((VW - 250) / Math.max(xs, 0.01), (VH - 190) / Math.max(ys, 0.01));
  const sy = Math.min(1.9, Math.max(1, (VH - 190) / Math.max(ys * k, 1)));
  const ox = (VW - xs * k) / 2, oy = (VH - ys * k * sy) / 2;
  const at = (p) => [ox + (p.lng - minLng) * KX * k, oy + (maxLat - p.lat) * k * sy];
  const nodes = towns.map((t) => { const [x, y] = at(t); return { ...t, x, y }; });
  const coast = COAST.map(([lg, lt]) => at({ lng: lg, lat: lt }));
  const coastPts = (x) => {
    for (let i = 1; i < coast.length; i++) if (x <= coast[i][0]) { const [x0, y0] = coast[i - 1], [x1, y1] = coast[i]; return y0 + ((y1 - y0) * (x - x0)) / Math.max(1, x1 - x0); }
    return coast[coast.length - 1][1];
  };
  // each label sits beside its town, on the side with more room, then is moved up or down until it touches no other label or town
  const box = (n) => { const w = n.name.length * 9.6 + 8; return n.right ? [n.x + 26, n.x + 26 + w] : [n.x - 26 - w, n.x - 26]; };
  nodes.forEach((n) => { n.right = n.x < VW * 0.58; n.ly = n.y; });
  // the region itself sits on the clearest spot of land near the middle of its towns, so every route can leave it without crossing a town
  const mid = { x: nodes.reduce((m, n) => m + n.x, 0) / nodes.length, y: nodes.reduce((m, n) => m + n.y, 0) / nodes.length };
  const seaY = (x) => coastPts(x);
  let hub = mid, best = -1e9;
  for (let x = 120; x <= VW - 120; x += 15) for (let y = 90; y <= VH - 130; y += 15) {
    if (y > seaY(x) - 40) continue;
    const near = Math.min(...nodes.map((n) => Math.hypot(n.x - x, n.y - y)));
    const score = Math.min(near, 130) - 0.12 * Math.hypot(mid.x - x, mid.y - y);
    if (score > best) { best = score; hub = { x, y }; }
  }
  const placed = [];
  [...nodes].sort((a, c) => a.y - c.y).forEach((n) => {
    const [x0, x1] = box(n);
    const clash = (y) => placed.some((q) => { const [a0, a1] = box(q); return x0 < a1 + 6 && x1 > a0 - 6 && Math.abs(q.ly - y) < 26; })
      || nodes.some((o) => o !== n && o.x > x0 - 14 && o.x < x1 + 14 && Math.abs(o.y - y) < 20)
      || (hub.x > x0 - 50 && hub.x < x1 + 50 && Math.abs(hub.y - y) < 50);
    let y = n.y, step = 0;
    while (clash(y) && step < 12) { step++; y = n.y + (step % 2 ? 1 : -1) * Math.ceil(step / 2) * 24; }
    n.ly = y; placed.push(n);
  });
  const b = at(base);
  return {
    nodes, hub, base: { x: b[0], y: b[1] },
    dots: villages.map((v) => { const [x, y] = at(v); return { slug: v.slug, name: v.name, x, y }; }),
    hull: hullOf([...nodes.map((n) => [n.x, n.y]), ...villages.map((v) => at(v)), b]),
    coast: `M${coast.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}`,
    coastEnd: coast,
  };
}

// `labels` are the page block's words: { towns, villages } (nodes, edited in place) and `base` (a string: it is drawn inside the SVG).
export default function RegionHero({ region, towns, villages, base, baseIsTown, labels }) {
  const [on, setOn] = useState(false);
  const [tour, setTour] = useState(0);
  const [hover, setHover] = useState("");
  useEffect(() => { const f = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(f); }, []);
  const geo = useMemo(() => build(towns, villages, base), [towns, villages, base]);
  useEffect(() => {
    if (!on || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTour((t) => t + 1), TOUR);
    return () => clearInterval(id);
  }, [on]);
  const { nodes, dots, hull, coast, coastEnd } = geo;
  const lit = hover || nodes[tour % nodes.length]?.slug;
  const route = (n) => `M${geo.hub.x.toFixed(1)} ${geo.hub.y.toFixed(1)} Q${((geo.hub.x + n.x) / 2 - (n.y - geo.hub.y) * 0.12).toFixed(1)} ${((geo.hub.y + n.y) / 2 + (n.x - geo.hub.x) * 0.12).toFixed(1)} ${n.x.toFixed(1)} ${n.y.toFixed(1)}`;
  const land = `${coast}L${coastEnd[coastEnd.length - 1][0] + 900} ${coastEnd[coastEnd.length - 1][1]}L${coastEnd[coastEnd.length - 1][0] + 900} -900L-900 -900L-900 ${coastEnd[0][1]}Z`;
  const sea = `${coast}L${coastEnd[coastEnd.length - 1][0] + 900} ${coastEnd[coastEnd.length - 1][1]}L${coastEnd[coastEnd.length - 1][0] + 900} 1500L-900 1500L-900 ${coastEnd[0][1]}Z`;

  return (
    <figure className="rgh" data-in={String(on)}>
      <div className="rgh-stage">
        <svg className="rgh-svg" viewBox={`0 0 ${VW} ${VH}`} role="group" aria-label={`${region.name}: the towns Nick covers, and the villages around them`}>
          <defs>
            <clipPath id="rgh-clip"><rect width={VW} height={VH} rx="30" /></clipPath>
            <radialGradient id="rgh-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#008cff" stopOpacity=".55" /><stop offset="1" stopColor="#008cff" stopOpacity="0" /></radialGradient>
            <linearGradient id="rgh-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080808" /><stop offset="1" stopColor="#080808" /></linearGradient>
          </defs>
          <g clipPath="url(#rgh-clip)">
            <path d={sea} className="rgh-sea" />
            <path d={land} fill="url(#rgh-land)" />
            <g className="rgh-waves" aria-hidden="true">{[0, 1, 2].map((k) => <path key={k} d={coast} style={{ "--k": k }} transform={`translate(0 ${14 + k * 16})`} />)}</g>
            <path d={coast} className="rgh-coast" pathLength="1" />
            <g className="rgh-grid" aria-hidden="true">
              {Array.from({ length: 12 }, (_, k) => <line key={`v${k}`} x1={k * 70} x2={k * 70} y1="0" y2={VH} />)}
              {Array.from({ length: 10 }, (_, k) => <line key={`h${k}`} y1={k * 70} y2={k * 70} x1="0" x2={VW} />)}
            </g>
            <path className="rgh-hull" d={`M${hull.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`} style={{ transformBox: "fill-box" }} />
            {dots.map((d, k) => <circle key={d.slug} cx={d.x} cy={d.y} r="2.8" className="rgh-vil" style={{ "--k": k }}><title>{d.name}</title></circle>)}
            {nodes.map((n, k) => (
              <g key={n.slug} className="rgh-route" data-lit={lit === n.slug} style={{ "--k": k }} aria-hidden="true">
                <path d={route(n)} className="rgh-route-bed" />
                <path d={route(n)} className="rgh-route-line" pathLength="1" />
                {lit === n.slug && <circle r="5" className="rgh-car"><animateMotion dur="1.9s" repeatCount="indefinite" path={route(n)} /></circle>}
              </g>
            ))}
            <g transform={`translate(${geo.hub.x.toFixed(1)} ${geo.hub.y.toFixed(1)})`} className="rgh-hub" aria-hidden="true">
              <circle r="46" fill="url(#rgh-glow)" /><circle r="15" className="rgh-hub-pulse" /><circle r="15" className="rgh-hub-pulse rgh-hub-pulse2" />
              <circle r="13" className="rgh-hub-ring" /><circle r="4.5" className="rgh-hub-dot" />
              <text y="36" textAnchor="middle" className="rgh-hub-lab">{region.name}</text>
            </g>
            {!baseIsTown && (
              <g transform={`translate(${geo.base.x} ${geo.base.y})`} className="rgh-base" aria-hidden="true">
                <circle r="34" fill="url(#rgh-glow)" /><circle r="9" className="rgh-base-ring" /><circle r="3.5" className="rgh-base-dot" />
                <text y="26" textAnchor="middle" className="rgh-base-lab">{labels.base}</text>
              </g>
            )}
            {nodes.map((n, k) => (
              <Link key={n.slug} href={areaPath(n.slug)} className="rgh-node" data-lit={lit === n.slug} aria-label={`Home personal trainer ${n.name}`}
                onMouseEnter={() => setHover(n.slug)} onMouseLeave={() => setHover("")} onFocus={() => setHover(n.slug)} onBlur={() => setHover("")}>
                <g transform={`translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`} style={{ "--k": k }}>
                  <circle r="30" className="rgh-hit" />
                  <circle r="11" className="rgh-halo" />
                  <circle r="9" className="rgh-dot" />
                  <path d={`M0 0L${n.right ? 22 : -22} ${(n.ly - n.y).toFixed(1)}`} className="rgh-lead" />
                  <text x={n.right ? 26 : -26} y={(n.ly - n.y + 5).toFixed(1)} textAnchor={n.right ? "start" : "end"} className="rgh-lab">{n.name}</text>
                </g>
              </Link>
            ))}
          </g>
        </svg>
        <p className="rgh-key" aria-hidden="true"><i /> {labels.towns} <i className="is-v" /> {labels.villages}</p>
      </div>
      <figcaption>
        <ul className="th-chips" aria-label={`Towns in ${region.name}`}>
          {nodes.map((n) => (
            <li key={n.slug}><Link href={areaPath(n.slug)} data-active={lit === n.slug} onMouseEnter={() => setHover(n.slug)} onMouseLeave={() => setHover("")} onFocus={() => setHover(n.slug)} onBlur={() => setHover("")}>{n.name}</Link></li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
