"use client";
import Link from "next/link";
import { areaPath, major, places, regions } from "@/lib/areas";

// The main towns within about 45 minutes of Axminster, grouped as Nick lists them. Villages are covered through their nearest town.
const groups = [
  ["east-devon", "East Devon", ["east-devon"]],
  ["exeter", "Exeter", ["exeter"]],
  ["somerset", "Somerset", ["south-somerset"]],
  ["west-dorset", "West Dorset", ["west-dorset"]],
];

export default function AreaDirectory() {
  return (
    <div className="directory">
      {groups.map(([key, label, regionIds]) => {
        const named = places.filter((p) => major.includes(p.slug) && regionIds.includes(p.region));
        return (
          <section key={key}>
            <h3>{regions[regionIds[0]] && key !== "exeter" ? <Link href={areaPath(regionIds[0])}>{label}</Link> : label}</h3>
            <ul>
              {named.map((p) => (
                <li key={p.slug}><Link href={areaPath(p.slug)} data-town="true">{p.name}</Link></li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="notice">Not listed? Villages around each town are covered too. Ask, and online coaching reaches you anywhere.</p>
    </div>
  );
}
