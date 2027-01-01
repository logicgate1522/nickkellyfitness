"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import RegionRoad from "./RegionRoad";
import { regionCounts, regionLabels } from "./CoverageMap";
import { checkCoverage, hubFor, major, places, towns, areaPath } from "@/lib/areas";
import { H, HUB, HUB_XY, W, boundsOf, coastLine, miles, proj, regionIds, seaPath, zones } from "@/lib/geo";

// The map and list lead with the major towns. Villages are covered through their nearest town.
const mainPlaces = places.filter((p) => major.includes(p.slug));
const mainCount = (id) => mainPlaces.filter((p) => (p.region === "exeter" ? "east-devon" : p.region) === id).length;
const tabs = [["all", "All", mainPlaces.length], ...regionIds.map((id) => [id, regionLabels[id], mainCount(id)]).filter(([id, , n]) => id !== "exeter" && n > 0)];
const popular = ["axminster", "honiton", "seaton", "sidmouth", "colyton", "lyme-regis", "bridport", "chard"].map((s) => places.find((p) => p.slug === s));
const alpha = [...mainPlaces].sort((a, b) => a.name.localeCompare(b.name));
const MAX_K = 7;
// West Dorset sits at the map's right edge: its label is drawn a little inward so it stays on screen at 1024px (R20).
const labelAt = { "east-devon": [-125, 55], "west-dorset": [0, -78], "south-somerset": [10, -100] };

const nodes = mainPlaces.map((p) => ({ p, xy: proj(p), town: !!towns[p.slug], main: towns[p.slug]?.tier === 1 || p.slug === "axminster" }));
const draw = [...nodes.filter((n) => !n.town), ...nodes.filter((n) => n.town)];
const bySlug = Object.fromEntries(nodes.map((n) => [n.p.slug, n]));
// Each place connects to its town (towns to Axminster). Delays ripple outward from the centre: towns by distance,
// then each town's villages a beat after it, so the network seems to grow from Axminster.
const maxD = Math.max(...nodes.map((n) => Math.hypot(n.xy[0] - HUB_XY[0], n.xy[1] - HUB_XY[1])));
const delayOf = {};
nodes.filter((n) => n.town).forEach((n) => { delayOf[n.p.slug] = 0.5 + (Math.hypot(n.xy[0] - HUB_XY[0], n.xy[1] - HUB_XY[1]) / maxD) * 1.5; });
const edges = nodes.filter((n) => n.p.slug !== "axminster").map((n, i) => {
  const hub = n.town ? HUB : hubFor(n.p);
  const d = n.town ? delayOf[n.p.slug] : (delayOf[hub.slug] ?? 1) + 0.45 + (i % 7) * 0.05;
  delayOf[n.p.slug] = d;
  return { id: n.p.slug, a: bySlug[hub.slug].xy, b: n.xy, town: n.town, region: n.p.region, hub: hub.slug, d };
});
// A gentle curve from one point to another, bowed to one side.
const curve = ([x1, y1], [x2, y2], bow = 0.18) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1; return `M${x1} ${y1}Q${mx - dy * bow} ${my + dx * bow} ${x2} ${y2}`; };
// Mostly 'contain' (the whole area is visible), a little 'cover' (less empty space on tall or narrow screens).
const baseScale = (z) => { const a = z.w / W, b = z.h / H; return Math.pow(Math.min(a, b), 0.7) * Math.pow(Math.max(a, b), 0.3); };
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clampView = (v, size) => {
  const s0 = baseScale(size), sc = s0 * v.k, w = size.w / sc, h = size.h / sc;
  return { k: v.k, cx: w >= W ? W / 2 : Math.min(W - w / 2, Math.max(w / 2, v.cx)), cy: h >= H ? H / 2 : Math.min(H - h / 2, Math.max(h / 2, v.cy)) };
};

const Glyph = ({ d, size = 18 }) => <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;
const glyph = { minus: "M5 12h14", plus: "M12 5v14M5 12h14", expand: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", shrink: "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5", moon: "M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z", sun: "M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z", reset: "M4 12a8 8 0 108-8H7M7 4L4 7l3 3" };

// ONE shared block, "coverage-explorer" (the same words wherever the map is shown). Place and county names are the
// place list itself (lib/areas.js); the sentences around them are the block's, with the name set between its pieces.
const defaults = {
  kicker: "Areas covered",
  title: "I come to you, within ",
  titleEm: "45 minutes",
  titleEnd: " of Axminster.",
  search: "Search your town, village or postcode",
  likely: " looks within reach.",
  likelyText: " I will confirm the journey with you.",
  outside: " is outside the regular home-training area.",
  outsideText: " Online coaching reaches you anywhere.",
  unsure: "Not sure about ",
  unsureEnd: ".",
  unsureText: " Ask me, or train online.",
  cta: CTA,
  ctaIn: "Book a free consultation in ",
  allTab: "All",
  allTowns: "All towns",
  showList: "View the main towns",
  hideList: "Hide the list",
  pickTitle: "Pick a place",
  pickText: "Tap the map, a town above, or search.",
  homeBase: " · my home base",
  about: " · about ",
  aboutEnd: " miles from Axminster",
  guide: " guide",
  guidesLabel: "Area guides",
  ring: "about 45 min",
};

// An interactive map of every place I cover: drag and zoom it, jump to a region, search a town or postcode,
// and see how far each place is from Axminster. `layout` is "band" (full width, home page) or "card" (inside a page).
export default function CoverageExplorer({ layout = "card", theme: startTheme = "day", title = true, guidesHref = "/areas", guidesLabel }) {
  const { data, hidden, E, editButton } = useCms("coverage-explorer", defaults, { label: "Coverage map", shared: true });
  const box = useRef(null);
  const view0 = useRef({ cx: W / 2, cy: H / 2, k: 1 });
  const raf = useRef(0);
  const drag = useRef(null);
  const dragged = useRef(false);
  const [size, setSize] = useState({ w: 900, h: 640 });
  const [view, setView] = useState({ cx: W / 2, cy: H / 2, k: 1 });
  const [region, setRegion] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  const [hover, setHover] = useState(null);
  const [theme, setTheme] = useState(startTheme);
  const [full, setFull] = useState(false);
  const [list, setList] = useState(false);
  const [on, setOn] = useState(false);

  const s0 = baseScale(size);
  const scale = s0 * view.k, u = 1 / scale, vw = size.w / scale, vh = size.h / scale;
  const x0 = view.cx - vw / 2, y0 = view.cy - vh / 2;
  const sizeRef = useRef(size);
  useEffect(() => { view0.current = view; sizeRef.current = size; });

  useEffect(() => {
    const el = box.current;
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.max(260, e.contentRect.width), h: Math.max(260, e.contentRect.height) }));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= 0.25) setOn(true); else if (e.intersectionRatio === 0) setOn(false); }, { threshold: [0, 0.25] });
    io.observe(el.parentElement); // the container, not the map: the map starts clipped away
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf.current); };
  }, []);
  useEffect(() => {
    const onFs = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);
  const flyTo = useCallback((t) => {
    cancelAnimationFrame(raf.current);
    const from = view0.current, sz = sizeRef.current;
    const to = clampView({ cx: t.cx, cy: t.cy, k: Math.min(MAX_K, Math.max(1, t.k)) }, sz);
    if (reduced()) { setView(to); return; }
    const t0 = performance.now(), D = 850;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / D), e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setView(clampView({ cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, k: from.k * Math.pow(to.k / from.k, e) }, sz));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);
  const fit = useCallback((b, pad = 80) => {
    const sz = sizeRef.current, sc = Math.min(sz.w / (b.x1 - b.x0 + pad * 2), sz.h / (b.y1 - b.y0 + pad * 2));
    flyTo({ cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, k: sc / baseScale(sz) });
  }, [flyTo]);
  const zoomAt = useCallback((px, py, f, animate = true) => {
    const v = view0.current, sz = sizeRef.current, s = baseScale(sz);
    const k = Math.min(MAX_K, Math.max(1, v.k * f)), sx = v.cx - sz.w / (2 * s * v.k) + px / (s * v.k);
    const sy = v.cy - sz.h / (2 * s * v.k) + py / (s * v.k);
    const t = { k, cx: sx - (px - sz.w / 2) / (s * k), cy: sy - (py - sz.h / 2) / (s * k) };
    if (animate) flyTo(t); else { cancelAnimationFrame(raf.current); setView(clampView(t, sz)); }
  }, [flyTo]);
  useEffect(() => {
    const el = box.current;
    const wheel = (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = el.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01), false); };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [zoomAt]);

  const choose = (place) => {
    const p = towns[place.slug] ? place : hubFor(place);
    setSel(p); setQ(""); setHover(null);
    if (region !== "all" && p.region !== region) setRegion("all");
    const [x, y] = proj(p), k = Math.max(view0.current.k, 2.6);
    flyTo({ cx: x, cy: y - 48 / (baseScale(sizeRef.current) * k), k });
  };
  const pickRegion = (id) => {
    setRegion(id);
    if (sel && id !== "all" && sel.region !== id) setSel(null);
    if (id === "all") flyTo({ cx: W / 2, cy: H / 2, k: 1 });
    else fit(boundsOf(places.filter((p) => p.region === id)), 70);
  };
  const reset = () => { setSel(null); setRegion("all"); setQ(""); flyTo({ cx: W / 2, cy: H / 2, k: 1 }); };
  const fullscreen = () => {
    const el = box.current;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => setFull((f) => !f));
    else setFull((f) => !f);
  };

  const onDown = (e) => { if (e.button > 0) return; drag.current = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy, on: false, id: e.pointerId }; };
  const onMove = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.on && Math.hypot(dx, dy) < 5) return;
    if (!d.on) { d.on = true; dragged.current = true; cancelAnimationFrame(raf.current); e.currentTarget.setPointerCapture?.(d.id); }
    setView(clampView({ k: view0.current.k, cx: d.cx - dx / scale, cy: d.cy - dy / scale }, sizeRef.current));
  };
  const onUp = () => { drag.current = null; setTimeout(() => { dragged.current = false; }, 0); };

  const ql = q.trim().toLowerCase();
  const matches = useMemo(() => (ql.length < 1 ? [] : [...places.filter((p) => p.name.toLowerCase().startsWith(ql)), ...places.filter((p) => !p.name.toLowerCase().startsWith(ql) && p.name.toLowerCase().includes(ql))].slice(0, 6)), [ql]);
  const cover = ql.length >= 2 && !matches.length ? checkCoverage(q) : null;
  const shown = useMemo(() => alpha.filter((p) => region === "all" || p.region === region), [region]);
  const cur = (hover && bySlug[hover]?.p) || sel; // hover holds a slug; resolve it to the place
  
  const live = hover ?? sel?.slug;
  const dim = (p) => region !== "all" && p.region !== region && p.slug !== "axminster";
  const at = (p) => { const [x, y] = proj(p); return [(x - x0) * scale, (y - y0) * scale]; };
  const labelled = (n) => n.main || (view.k >= 2.2 && n.town) || view.k >= 3.6 || n.p.slug === live;
  const link = cur && cur.slug !== "axminster" ? (towns[cur.slug] ? [[cur.slug, "axminster"]] : [[cur.slug, hubFor(cur).slug], [hubFor(cur).slug, "axminster"]]) : [];
  const hubOf = sel ? (towns[sel.slug] ? sel : hubFor(sel)) : null;
  const popLeft = cur ? Math.min(size.w - 120, Math.max(120, at(cur)[0])) : 0;
  const away = (p) => (p.slug === "axminster" ? <E.Text path="homeBase" /> : <><E.Text path="about" />{Math.max(1, Math.round(miles(HUB, p)))}<E.Text path="aboutEnd" /></>);

  if (hidden) return null;
  return (
    <div className={`ex${full ? " ex-full" : ""}`} data-layout={layout} data-theme={theme} data-on={on}>
      {editButton}
      <div className="ex-a">
        {layout === "band" && <p className="ex-kicker"><E.Text path="kicker" /></p>}
        {title && <h2><E.Text path="title" /><em><E.Text path="titleEm" /></em><E.Text path="titleEnd" /></h2>}
        <div className="ex-search">
          <label className="ex-field"><Icon name="pin" size={20} />
            <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && matches[0]) { e.preventDefault(); choose(matches[0]); } if (e.key === "Escape") setQ(""); }} placeholder={data.search} aria-label={data.search} autoComplete="off" role="combobox" aria-expanded={matches.length > 0} aria-controls="ex-suggest" />
            {q && <button type="button" className="ex-clear" onClick={() => setQ("")} aria-label="Clear search"><Icon name="x" size={16} /></button>}
          </label>
          {matches.length > 0 && <ul id="ex-suggest" className="ex-suggest" role="listbox">{matches.map((p) => <li key={p.slug}><button type="button" role="option" aria-selected="false" onClick={() => choose(p)}><Icon name="pin" size={16} /><b>{p.name}</b><small>{regionLabels[p.region]}</small></button></li>)}</ul>}
        </div>
        {cover && (
          <div className="ex-cover" data-s={cover.status} aria-live="polite">
            <p>
              {cover.status === "likely" && <><strong>{cover.label}<E.Text path="likely" /></strong><E.Text path="likelyText" /></>}
              {cover.status === "outside" && <><strong>{cover.label}<E.Text path="outside" /></strong><E.Text path="outsideText" /></>}
              {cover.status === "unsure" && <><strong><E.Text path="unsure" />{cover.label}<E.Text path="unsureEnd" /></strong><E.Text path="unsureText" /></>}
            </p>
            <EnquireButton className="x-btn x-btn-ghost" train={cover.status === "outside" ? "online" : "home"} town={cover.label}><E.Text path="cta" /> <Icon name="arrow" size={16} /></EnquireButton>
          </div>
        )}
        {layout === "band" ? <RegionRoad tabs={tabs} region={region} onPick={pickRegion} all={<E.Text path="allTowns" />} /> : (
          <div className="ex-tabs" role="tablist" aria-label="Region">
            {tabs.map(([id, name, n], k) => <button key={k} type="button" role="tab" aria-selected={region === id} onClick={() => pickRegion(id)}>{id === "all" ? <E.Text path="allTab" /> : name}<small>{n}</small></button>)}
          </div>
        )}
      </div>

      <div className="ex-b">
        <button type="button" className="ex-all" aria-expanded={list} onClick={() => setList((v) => !v)}>{list ? <E.Text path="hideList" /> : <E.Text path="showList" />}<Icon name="arrow" size={16} /></button>
        {list && <ul className="ex-list" aria-label="All places covered">{shown.map((p) => <li key={p.slug}><button type="button" data-town={!!towns[p.slug]} aria-pressed={sel?.slug === p.slug} onMouseEnter={() => setHover(p.slug)} onMouseLeave={() => setHover(null)} onClick={() => choose(p)}>{p.name}</button></li>)}</ul>}
        <div className="ex-card" aria-live="polite">
          <Icon name="pin" size={26} />
          {sel ? (
            <div><strong>{sel.name}</strong><span>{regionLabels[sel.region]}{away(sel)}</span></div>
          ) : <div><strong><E.Text path="pickTitle" /></strong><span><E.Text path="pickText" /></span></div>}
        </div>
        <div className="ex-cta">
          <EnquireButton className="x-btn x-btn-primary" train={sel ? "home" : undefined} town={sel?.name} data-magnetic>{sel ? <><E.Text path="ctaIn" />{sel.name}</> : <E.Text path="cta" />} <Icon name="arrow" size={18} /></EnquireButton>
          {hubOf && towns[hubOf.slug] ? <Link className="x-link" href={areaPath(hubOf.slug)}>{hubOf.name}<E.Text path="guide" /> <Icon name="arrow" size={16} /></Link> : <Link className="x-link" href={guidesHref}>{guidesLabel ?? <E.Text path="guidesLabel" />} <Icon name="arrow" size={16} /></Link>}
        </div>
      </div>

      <div className="ex-map" ref={box} data-zoomed={view.k > 1.05}>
        <svg viewBox={`${x0} ${y0} ${vw} ${vh}`} preserveAspectRatio="none" role="group" aria-label="Map of the main towns Nick covers, all within about 45 minutes of Axminster"
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onDoubleClick={(e) => { const r = box.current.getBoundingClientRect(); zoomAt(e.clientX - r.left, e.clientY - r.top, 1.8); }}>
          <defs>
            <linearGradient id="ex-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: "var(--ex-sea1)" }} /><stop offset="1" style={{ stopColor: "var(--ex-sea2)" }} /></linearGradient>
            <radialGradient id="ex-glow"><stop offset="0" stopColor="#008cff" stopOpacity=".5" /><stop offset="1" stopColor="#008cff" stopOpacity="0" /></radialGradient>
          </defs>
          <rect x="-700" y="-700" width={W + 1400} height={H + 1400} style={{ fill: "var(--ex-land)" }} />
          {regionIds.map((id, k) => <path key={k} className="ex-zone" d={zones[id].d} data-on={region === id} data-dim={region !== "all" && region !== id} />)}
          <path className="ex-sea" d={seaPath} fill="url(#ex-sea)" />
          <path className="ex-shore-glow" d={coastLine} />
          <path className="ex-shore" d={coastLine} />
          <circle cx={HUB_XY[0]} cy={HUB_XY[1]} r="330" fill="url(#ex-glow)" className="ex-halo" />
          {[[430, String(data.ring || "")]].map(([r, t], i) => (
            <g key={i} className="ex-rg" style={{ "--i": i }}>
              <circle className="ex-ring" data-out cx={HUB_XY[0]} cy={HUB_XY[1]} r={r} />
              <text x={HUB_XY[0] + Math.cos(1.05) * r} y={HUB_XY[1] + Math.sin(1.05) * r + 4 * u} style={{ fontSize: `${11 * u}px`, letterSpacing: `${0.14 * 11 * u}px` }}>{t.toUpperCase()}</text>
            </g>
          ))}
          <g className="ex-ripples">{[0, 1, 2].map((_, i) => <circle key={i} className="ex-rip" cx={HUB_XY[0]} cy={HUB_XY[1]} r="430" style={{ "--i": i }} />)}</g>
          <g className="ex-edges">{edges.map((e) => <path key={e.id} className="ex-edge" d={curve(e.a, e.b, 0.13)} pathLength="100" data-town={e.town} data-dim={region !== "all" && e.region !== region} style={{ "--d": `${e.d}s` }} />)}</g>
          <g className="ex-links">{link.map(([f, t], i) => <path key={`${cur.slug}-${i}`} className="ex-link" d={curve(bySlug[f].xy, bySlug[t].xy, i ? -0.14 : 0.16)} pathLength="100" style={{ "--d": `${i * 260}ms` }} />)}</g>
          <g className="ex-labels" style={{ opacity: view.k > 2.4 ? 0 : 1 }}>{regionIds.filter((id) => id !== "exeter").map((id, k) => <text key={k} x={zones[id].cx + labelAt[id][0]} y={zones[id].cy + labelAt[id][1]} style={{ fontSize: `${12 * u}px`, letterSpacing: `${0.4 * 12 * u}px` }} data-dim={region !== "all" && region !== id}>{regionLabels[id].toUpperCase()}</text>)}</g>

          {draw.map((n) => {
            const { p } = n;
            const isCur = cur?.slug === p.slug, isSel = sel?.slug === p.slug, isHub = p.slug === "axminster";
            return (
              <g key={p.slug} className="ex-node" transform={`translate(${n.xy[0]} ${n.xy[1]}) scale(${u})`} data-town={n.town} data-main={n.main} data-dim={dim(p)} data-cur={isCur} data-sel={isSel} style={{ "--d": `${(delayOf[p.slug] ?? 0) + 0.15}s` }}
                onMouseEnter={() => setHover(p.slug)} onMouseLeave={() => setHover(null)} onClick={() => !dragged.current && choose(p)}
                tabIndex={n.town ? 0 : -1} role="button" aria-label={`${p.name}, ${regionLabels[p.region]}`} aria-pressed={isSel}
                onFocus={() => n.town && setHover(p.slug)} onBlur={() => setHover(null)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), choose(p))}>
                <circle className="ex-hit" r="18" />
                {(isHub || isCur) && <circle className="ex-pulse" r={isHub ? 16 : 11} />}
                <circle className="ex-dot" r={isHub ? 10 : n.town ? 6.5 : 4.2} />
                {isHub && <circle className="ex-core" r="4" />}
                {labelled(n) && <text className="ex-lab" y={isHub ? 30 : -12} textAnchor="middle">{p.name}</text>}
              </g>
            );
          })}
        </svg>

        {cur && (() => { const [px, py] = at(cur); return (
          <div className="ex-pop" style={{ left: popLeft, top: Math.max(78, py) }} data-sel={sel?.slug === cur.slug} key={cur.slug}>
            <strong>{cur.name}</strong>
            <span>{regionLabels[cur.region]}{away(cur)}</span>
            {sel?.slug === cur.slug && <EnquireButton className="ex-pop-go" train="home" town={cur.name}><E.Text path="cta" /> <Icon name="arrow" size={14} /></EnquireButton>}
            <i style={{ left: `calc(50% + ${px - popLeft}px)` }} />
          </div>
        ); })()}

        <div className="ex-tools">
          <button type="button" onClick={() => setTheme((t) => (t === "night" ? "day" : "night"))} aria-label={theme === "night" ? "Switch to the day map" : "Switch to the night map"} title={theme === "night" ? "Day map" : "Night map"}><Glyph d={theme === "night" ? glyph.sun : glyph.moon} /></button>
          <button type="button" onClick={fullscreen} aria-label={full ? "Exit full screen" : "Full screen map"} title="Full screen"><Glyph d={full ? glyph.shrink : glyph.expand} /></button>
        </div>
        <div className="ex-zoom">
          <button type="button" onClick={() => zoomAt(size.w / 2, size.h / 2, 1.7)} aria-label="Zoom in" title="Zoom in (or Ctrl + scroll)"><Glyph d={glyph.plus} /></button>
          <button type="button" onClick={() => zoomAt(size.w / 2, size.h / 2, 1 / 1.7)} aria-label="Zoom out" title="Zoom out"><Glyph d={glyph.minus} /></button>
          <button type="button" onClick={reset} aria-label="Reset the map" title="Reset"><Glyph d={glyph.reset} /></button>
        </div>
      </div>
    </div>
  );
}
