import Link from "next/link";
import VillageScene from "./VillageScene";
import HowStory from "./HowStory";
import Icon from "../Icon";
import { Around, Book, Crumbs, Head, HeroActions } from "./Shared";
import { HUB, miles } from "@/lib/geo";
import { areaPath, hubFor, neighbourTowns, regions, villagesNear } from "@/lib/areas";

// A village page: same structure and look as the town pages, built from the village's own position.
// The map is a quiet route from the nearest town to the village; nothing on it is a travel time.
const photoFor = { "east-devon": "/photos/coast-lift.jpg", "west-dorset": "/photos/coast-press.jpg", "south-somerset": "/photos/kit-garden.jpg", exeter: "/photos/coast-lift.jpg" };

// The town sits in the middle and every village it covers is placed around it by real compass bearing
// (spread out just enough that names never collide). The village you are on is the lime path; the rest are
// quiet blue paths, and every village is a link.
function layout(hub, list) {
  const CX = 290, CY = 175;
  const pts = list.map((v) => {
    const x = (v.lng - hub.lng) * 0.633, y = hub.lat - v.lat;
    return { v, d: Math.hypot(x, y), t: Math.atan2(y, x) };
  }).sort((a, b) => a.t - b.t);
  const n = pts.length;
  if (n > 1) {
    // start the ring after its widest gap, then enforce a minimum angle between neighbours
    let gap = 0, at = 0;
    pts.forEach((p, i) => { const g = (pts[(i + 1) % n].t - p.t + 2 * Math.PI) % (2 * Math.PI); if (g > gap) { gap = g; at = (i + 1) % n; } });
    const ring = [...pts.slice(at), ...pts.slice(0, at)];
    for (let i = 1; i < n; i++) while (ring[i].t < ring[i - 1].t) ring[i].t += 2 * Math.PI;
    const sep = Math.min(0.62, (2 * Math.PI * 0.86) / n);
    const mean = ring.reduce((m, p) => m + p.t, 0) / n;
    for (let i = 1; i < n; i++) if (ring[i].t - ring[i - 1].t < sep) ring[i].t = ring[i - 1].t + sep;
    const shift = mean - ring.reduce((m, p) => m + p.t, 0) / n;
    ring.forEach((p) => { p.t += shift; });
    pts.splice(0, n, ...ring);
  }
  const dmax = Math.max(...pts.map((p) => p.d), 0.0001);
  return { CX, CY, nodes: pts.map((p, i) => {
    const r = 98 + 46 * (p.d / dmax) + (i % 2 ? 12 : 0);
    return { v: p.v, x: CX + Math.cos(p.t) * r * 1.42, y: CY + Math.sin(p.t) * r * 1.02 };
  }) };
}

function Route({ hub, place, list }) {
  const { CX, CY, nodes } = layout(hub, list);
  const line = (n) => `M${CX} ${CY} Q${(CX + n.x) / 2 - (n.y - CY) * 0.12} ${(CY + n.y) / 2 + (n.x - CX) * 0.12} ${n.x} ${n.y}`;
  const on = nodes.find((n) => n.v.slug === place.slug);
  return (
    <svg className="vl-route" viewBox="0 0 580 350" role="group" aria-label={`Villages covered from ${hub.name}. You are on ${place.name}.`}>
      <defs>
        <pattern id="vl-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="1" /></pattern>
        <linearGradient id="vl-line" x1="0" x2="1"><stop offset="0" stopColor="#c6f547" /><stop offset="1" stopColor="#e6ff8f" /></linearGradient>
      </defs>
      <rect width="580" height="350" rx="22" fill="url(#vl-grid)" />
      {nodes.filter((n) => n !== on).map((n) => <path key={n.v.slug} d={line(n)} className="vl-spoke" />)}
      {on && <><path d={line(on)} className="vl-draw" pathLength="1" /><circle r="5" className="vl-dot"><animateMotion dur="4.5s" repeatCount="indefinite" path={line(on)} /></circle></>}
      {nodes.map((n) => {
        const right = n.x >= CX;
        const here = n === on;
        return (
          <Link key={n.v.slug} href={areaPath(n.v.slug)} className={`vl-node${here ? " is-here" : ""}`} aria-label={`${n.v.name}${here ? " (this page)" : ""}`} aria-current={here ? "page" : undefined}>
            <g transform={`translate(${n.x} ${n.y})`}>
              <circle r="22" className="vl-hit" />
              {here && <><circle r="10" className="vl-ring" /><circle r="10" className="vl-ring vl-ring2" /></>}
              <circle r={here ? 9 : 7} className="vl-pt" />
              <text x={right ? 17 : -17} y="5" textAnchor={right ? "start" : "end"} className="vl-lab">{n.v.name}</text>
            </g>
          </Link>
        );
      })}
      <Link href={areaPath(hub.slug)} className="vl-node vl-hubnode" aria-label={`${hub.name} (nearest town)`}>
        <g transform={`translate(${CX} ${CY})`}>
          <circle r="30" className="vl-hit" />
          <circle r="19" className="vl-hub" />
          <circle r="6" className="vl-hubdot" />
          <text y="40" textAnchor="middle" className="vl-lab vl-lab-hub">{hub.name}</text>
        </g>
      </Link>
    </svg>
  );
}

export default function Village({ place, faqs, crumbs }) {
  const { name } = place;
  const hub = hubFor(place);
  const region = regions[place.region];
  const fromHub = miles(hub, place);
  const fromBase = miles(HUB, place);
  const siblings = villagesNear(hub.slug).filter((v) => v.slug !== place.slug);
  const near = [hub, ...neighbourTowns(hub.slug, 3)];
  const town = { name, angle: `${name} sits close to ${hub.name}, so Nick can bring a fully equipped session to your home or garden. Strength, balance, mobility or confidence: everything is planned around you, in your own space.` };
  return (
    <>
      <section className="ar-hero vl-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbs} />
            <p className="ar-kicker">{region?.name ?? "Devon"} · Covered from {hub.name}</p>
            <h1 className="vl-h1">Home personal trainer in <em>{name}.</em></h1>
            <p className="ar-lead">Private, one-to-one coaching for the over-40s, brought to your door. No gym, no travelling, just steady progress.</p>
            <HeroActions town={name} />
            <ul className="vl-facts">
              <li><b>{fromHub < 1 ? "<1" : fromHub.toFixed(1)}<small> mi</small></b><span>from {hub.name}</span></li>
              <li><b>{fromBase < 1 ? "<1" : Math.round(fromBase)}<small> mi</small></b><span>from Axminster base</span></li>
              <li><b>23<small> yrs</small></b><span>coaching experience</span></li>
            </ul>
          </div>
          <figure className="vl-map"><Route hub={hub} place={place} list={villagesNear(hub.slug)} /><figcaption>Tap a village to open its page. Positions are approximate.</figcaption></figure>
        </div>
      </section>

      <section className="vl-glance" aria-labelledby="vl-glance-h">
        <VillageScene
          name={name}
          hub={hub.name}
          count={siblings.length + 1}
          siblings={siblings.map((v) => ({ label: v.name, href: areaPath(v.slug) }))}
          enquiry={{ train: "home", town: name, service: `Home personal training in ${name}` }}
        />
      </section>

      <section className="ar-sec vl-hs" aria-labelledby="vl-how-h">
        <div className="wrap">
          <div className="vl-hshead">
            <p className="vl-chip" data-a="up"><Icon name="chat" size={18} /><span><b>Free</b>15-minute chat</span></p>
            <Head mid id="vl-how-h" kicker="How it works" title={<>Three steps. <em>No guesswork.</em></>}>From first hello to the first rep in {name}.</Head>
            <p className="vl-chip vl-chip-r" data-a="up"><Icon name="home" size={18} /><span><b>At your home</b>45-minute sessions</span></p>
          </div>
          <HowStory name={name} hub={hub.name} />
        </div>
      </section>

      <Book town={town} photo={photoFor[place.region] ?? "/photos/coast-lift.jpg"} position="50% 30%" bridge={<span aria-hidden="true" />} />
      <Around slug={hub.slug} name={name} neighbours={near} faqs={faqs} bridge={<span aria-hidden="true" />} fx="swing" hideNear />
    </>
  );
}
