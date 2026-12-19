"use client";
import Link from "next/link";
import { useState } from "react";
import useAutoStep from "../private/useAutoStep";
import { hubFor, places } from "@/lib/areas";
import { HUB, miles } from "@/lib/geo";

const list = places.filter((p) => p.slug !== "axminster").map((p) => ({ ...p, mi: miles(HUB, p) })).sort((a, b) => a.mi - b.mi);
const MAX = Math.ceil(list.at(-1).mi);
const stops = [3, 8, 14, MAX];
const SHOW = 18; // the newest arrivals are the interesting ones

// How far from base? Drag the handle and the places within that distance gather underneath.
export default function Ruler() {
  const [pick, setPick] = useState(null);
  const { ref, step } = useAutoStep(stops.length, 2600);
  const reach = pick ?? stops[step];
  const inside = list.filter((p) => p.mi <= reach);
  return (
    <div className="ru" ref={ref} style={{ "--f": (reach - 1) / (MAX - 1) }}>
      <p className="ru-read"><strong>{reach}</strong><span>miles from Axminster<br /><b>{inside.length} places</b></span></p>
      <div className="ru-track">
        <input type="range" min="1" max={MAX} value={reach} aria-label="Distance from Axminster in miles" onChange={(e) => setPick(Number(e.target.value))} />
        <div className="ru-ticks" aria-hidden="true">{Array.from({ length: MAX }, (_, i) => <i key={i} data-on={i < reach} data-big={(i + 1) % 5 === 0} />)}</div>
      </div>
      <ul className="ru-towns">
        {inside.slice(-SHOW).map((p) => <li key={p.slug}><Link href={`/areas/${hubFor(p).slug}`}>{p.name}<small>{Math.round(p.mi)} mi</small></Link></li>)}
        {inside.length > SHOW && <li className="ru-more">and {inside.length - SHOW} closer to base</li>}
        {inside.length === 0 && <li className="ru-more">Just Axminster itself.</li>}
      </ul>
      <p className="ar-fine">Approximate straight-line distances. What counts is about 45 minutes&apos; drive, so ask if you are near the edge.</p>
    </div>
  );
}
