import Link from "next/link";
import { places, towns, areaPath } from "@/lib/areas";

// Schematic map drawn from approximate coordinates. The ring is illustrative: coverage is by driving time.
const W = 760;
const H = 440;
const x = (lng) => +(((lng + 3.6) / 1.22) * W).toFixed(1);
const y = (lat) => +(((51.07 - lat) / 0.49) * H).toFixed(1);

const coast = [[-3.6, 50.6], [-3.47, 50.66], [-3.42, 50.615], [-3.32, 50.628], [-3.24, 50.675], [-3.14, 50.688], [-3.07, 50.702], [-2.99, 50.71], [-2.93, 50.722], [-2.84, 50.722], [-2.76, 50.71], [-2.64, 50.68], [-2.52, 50.635], [-2.45, 50.61], [-2.38, 50.615]];
const crowded = ["exmouth", "ilminster", "crewkerne", "seaton", "bridport", "dorchester"];
const labelled = ["axminster", "honiton", "sidmouth", "seaton", "lyme-regis", "bridport", "chard", "crewkerne", "exeter", "yeovil", "taunton", "dorchester", "exmouth", "ilminster"];

export default function ServiceMap({ active }) {
  const hub = places.find((p) => p.slug === "axminster");
  const line = coast.map(([lng, lat]) => `${x(lng)},${y(lat)}`).join(" L");
  return (
    <figure className="map">
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Map of the coaching area around Axminster">
        <path className="map-sea" d={`M0,${H} L0,${y(50.6)} L${line} L${W},${H} Z`} />
        <path className="map-coast" d={`M${line}`} />
        <text className="map-sea-label" x={x(-3.05)} y={y(50.62)}>Lyme Bay</text>
        <ellipse className="map-ring" cx={x(hub.lng)} cy={y(hub.lat)} rx="290" ry="200" />
        <circle className="map-pulse" cx={x(hub.lng)} cy={y(hub.lat)} r="14" />
        {places.filter((p) => !labelled.includes(p.slug)).map((p) => (
          <circle key={p.slug} className="map-village" cx={x(p.lng)} cy={y(p.lat)} r="2.4" />
        ))}
        {places.filter((p) => labelled.includes(p.slug) && towns[p.slug]).map((p) => {
          const main = p.slug === "axminster" || p.slug === active;
          const left = p.slug === "dorchester";
          return (
            <Link key={p.slug} href={areaPath(p.slug)} className="map-town" data-main={main} data-crowded={crowded.includes(p.slug) && !main} aria-label={`Home personal training in ${p.name}`}>
              <circle cx={x(p.lng)} cy={y(p.lat)} r={main ? 8 : 5} />
              <text x={x(p.lng) + (left ? -10 : 10)} y={y(p.lat) + (p.slug === "seaton" ? 14 : 4)} textAnchor={left ? "end" : "start"}>{p.name}</text>
            </Link>
          );
        })}
      </svg>
      <figcaption>Illustrative map. Coverage is about 45 minutes&apos; drive from Axminster.</figcaption>
    </figure>
  );
}
