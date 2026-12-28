"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { major, places, regions, towns, areaPath } from "@/lib/areas";
import { boundsOf, proj, zones } from "@/lib/geo";

// [region, the part of the heading it stands for, photo, towns named on its map]
const views = [
  ["east-devon", "Coast", "/photos/coast-bands.jpg", ["axminster", "honiton", "sidmouth", "seaton", "exmouth"]],
  ["west-dorset", "Vale", "/images/kettlebell-beach.jpg", ["lyme-regis", "bridport", "beaminster", "dorchester"]],
  ["south-somerset", "Market town", "/photos/partner-medball.jpg", ["chard", "crewkerne", "ilminster", "yeovil", "taunton"]],
].map(([id, word, photo, named]) => {
  const all = places.filter((p) => p.region === id && major.includes(p.slug));
  const b = boundsOf(all);
  const size = Math.max(b.x1 - b.x0, b.y1 - b.y0) + 140;
  return {
    id, word, photo, named, all,
    name: regions[id].name, intro: regions[id].intro,
    links: all.filter((p) => towns[p.slug]).slice(0, 6),
    view: { x: (b.x0 + b.x1 - size) / 2, y: (b.y0 + b.y1 - size) / 2, size },
  };
});

export default function Counties() {
  const { ref, step, play, go } = useAutoStep(views.length, 2500);
  const i = step % views.length;
  const now = views[i];
  const { x, y, size } = now.view;
  const fs = size / 24;

  return (
    <div className="ct" ref={ref} data-play={play || undefined}>
      <div className="ct-photos" aria-hidden="true">
        {views.map((v, k) => <Image key={v.id} src={v.photo} alt="" fill sizes="100vw" data-on={k === i || undefined} data-was={k === (i + views.length - 1) % views.length || undefined} />)}
      </div>

      <div className="wrap ct-body">
        <header className="ct-head">
          <p className="ar-kicker">Three counties</p>
          <h2 id="hb-reg-h">Coast, vale and <em>market town.</em></h2>
        </header>

        <div className="ct-info" key={now.id} id="ct-panel">
          <h3>{now.name}</h3>
          <p>{now.intro}</p>
          <ul>{now.links.map((p, k) => <li key={p.slug} style={{ "--k": k }}><Link href={areaPath(p.slug)}>{p.name}</Link></li>)}</ul>
          <Link className="x-btn x-btn-white" href={areaPath(now.id)}>Explore {now.name} <Icon name="arrow" size={18} /></Link>
        </div>

        <figure className="ct-map" key={`map-${now.id}`}>
          <svg viewBox={`${x} ${y} ${size} ${size}`} role="img" aria-label={`Illustrative map of the places covered in ${now.name}`}>
            <path className="ct-zone" d={zones[now.id].d} pathLength="100" />
            {now.all.map((p, k) => { const [a, b] = proj(p); return <circle key={p.slug} className="ct-dot" cx={a} cy={b} r={size / (towns[p.slug] ? 85 : 150)} style={{ "--k": k }} />; })}
            {now.named.map((slug, k) => {
              const p = now.all.find((q) => q.slug === slug);
              const [a, b] = proj(p);
              return <text key={slug} x={a} y={b - fs * 0.75} style={{ fontSize: fs, "--k": k }}>{p.name}</text>;
            })}
          </svg>
          <figcaption><b>{now.all.length}</b> places in {now.name}</figcaption>
        </figure>

        <div className="ct-tabs" role="group" aria-label="Choose a county">
          {views.map((v, k) => (
            <button key={v.id} type="button" aria-pressed={k === i} aria-controls="ct-panel" onClick={() => go(k)}>
              <i aria-hidden="true" />
              <small>0{k + 1} · {v.word}</small>
              <b>{v.name}</b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
