"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { areaPath, hubFor, places, villagesNear } from "@/lib/areas";
import { villageBlock, villageCopy } from "@/lib/blocks/areas";
import { useStable } from "@/lib/useStable";
import AreaFaq from "./AreaFaq";
import Book from "./BookVisual";
import HowSection from "./HowStory";
import { Crumbs, crumbItems, HeroActions } from "./Shared";
import VillageScene from "./VillageScene";

// A village page: same structure and look as the town pages, built from the village's own position.
// The map is a quiet route from the nearest town to the village; nothing on it is a travel time.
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
        <linearGradient id="vl-line" x1="0" x2="1"><stop offset="0" stopColor="#008cff" /><stop offset="1" stopColor="#008cff" /></linearGradient>
      </defs>
      <rect width="580" height="350" rx="22" fill="url(#vl-grid)" />
      {nodes.filter((n) => n !== on).map((n) => { const { slug } = n.v; return <path key={slug} d={line(n)} className="vl-spoke" />; })}
      {on && <><path d={line(on)} className="vl-draw" pathLength="1" /><circle r="5" className="vl-dot"><animateMotion dur="4.5s" repeatCount="indefinite" path={line(on)} /></circle></>}
      {nodes.map((n) => {
        const right = n.x >= CX;
        const here = n === on;
        const { slug } = n.v;
        return (
          <Link key={slug} href={areaPath(n.v.slug)} className={`vl-node${here ? " is-here" : ""}`} aria-label={`${n.v.name}${here ? " (this page)" : ""}`} aria-current={here ? "page" : undefined}>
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

// ONE block per village, "village-<slug>" (lib/blocks/areas.js). Village addresses 301 to their town, so this page
// is only reached by a direct render; it keeps working all the same.
export default function Village({ slug }) {
  const place = places.find((p) => p.slug === slug);
  const { name } = place;
  const hub = hubFor(place);
  const defaults = useStable(villageCopy(slug));
  const { data, hidden, E, editButton, editMode } = useCms(villageBlock(slug), defaults, { label: `Village page: ${name}` });
  if (hidden) return null;
  const siblings = villagesNear(hub.slug).filter((v) => v.slug !== place.slug);
  const copy = { ...data, E, editMode };
  return (
    <>
      {editButton}
      <section className="ar-hero vl-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbItems(copy)} home={<E.Text path="home" />} />
            <p className="ar-kicker"><E.Text path="kicker" /></p>
            <h1 className="vl-h1"><E.Text path="title" /><em><E.Text path="titleEm" /></em></h1>
            <p className="ar-lead"><E.Text path="lead" /></p>
            <HeroActions town={name} label={<E.Text path="cta" />} />
            <ul className="vl-facts">
              {data.facts.map((f, i) => (
                <li key={i}><E.Item path="facts" index={i} /><b><E.Text path={`facts.${i}.num`} /><small><E.Text path={`facts.${i}.unit`} /></small></b><span><E.Text path={`facts.${i}.text`} /></span></li>
              ))}
            </ul>
            <E.Add path="facts" label="Add fact" />
          </div>
          <figure className="vl-map"><Route hub={hub} place={place} list={villagesNear(hub.slug)} /><figcaption><E.Text path="mapCap" /></figcaption></figure>
        </div>
      </section>

      <section className="vl-glance" aria-labelledby="vl-glance-h">
        <VillageScene
          data={copy}
          name={name}
          siblings={siblings.map((v) => ({ label: v.name, href: areaPath(v.slug) }))}
          enquiry={{ train: "home", town: name, service: `Home personal training in ${name}` }}
        />
      </section>

      <HowSection sub={<E.Text path="howSub" />} arrive={<E.Text path="howArrive" />} door={<E.Text path="howDoor" />} leaves={<E.Text path="howLeaves" />} cta={false} />

      <Book kicker={<E.Text path="bookKicker" />} lead={<E.Text path="bookLead" />} plan={<E.Text path="bookPlan" />} come={<E.Text path="bookCome" />} photo={data.photo} photoTool={<E.Image path="photo" />} position="50% 30%" service={`Home personal training in ${name}`} />
      <AreaFaq entry={copy} />
    </>
  );
}
