"use client";
import Link from "next/link";
import { useState } from "react";
import { hubFor, places, regions, towns, areaPath } from "@/lib/areas";

export default function AreaDirectory() {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("all");
  const match = (p) => p.name.toLowerCase().includes(q.trim().toLowerCase()) && (region === "all" || p.region === region);
  const count = places.filter(match).length;
  const groups = [...Object.entries(regions), ["exeter", { name: "Exeter" }]];

  return (
    <div className="directory">
      <div className="directory-tools">
        <input type="search" aria-label="Search towns and villages" placeholder="Search your town or village" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="chips">
          {[["all", "All areas"], ...groups.map(([k, v]) => [k, v.name])].map(([k, label]) => (
            <button key={k} type="button" className="chip" aria-pressed={region === k} onClick={() => setRegion(k)}>{label}</button>
          ))}
        </div>
        <p aria-live="polite">{count} {count === 1 ? "community" : "communities"}</p>
      </div>
      {groups.map(([key, r]) => {
        const list = places.filter((p) => p.region === key);
        return (
          <section key={key} hidden={!list.some(match)}>
            <h3>{regions[key] ? <Link href={areaPath(key)}>{r.name}</Link> : r.name}</h3>
            <ul>
              {list.map((p) => {
                const hub = hubFor(p);
                return (
                  <li key={p.slug} hidden={!match(p)}>
                    <Link href={areaPath(hub.slug)} data-town={!!towns[p.slug]}>
                      {p.name}
                      {!towns[p.slug] && <small>via {hub.name}</small>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      {count === 0 && <p className="notice">Not listed? You may still be within reach. Ask, or train with me online.</p>}
    </div>
  );
}
