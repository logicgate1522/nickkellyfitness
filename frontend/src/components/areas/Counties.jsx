"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { major, places, towns, areaPath } from "@/lib/areas";
import { boundsOf, proj, zones } from "@/lib/geo";

// [region, towns named on its map]. The words and photos of each county's panel are the /areas block's `counties`
// (`data` = { ...data, E } of "areas-page", in this order); its places and map are drawn from lib/areas.js.
const views = [
  ["east-devon", ["axminster", "honiton", "sidmouth", "seaton", "exmouth"]],
  ["west-dorset", ["lyme-regis", "bridport", "beaminster", "dorchester"]],
  ["south-somerset", ["chard", "crewkerne", "ilminster", "yeovil", "taunton"]],
].map(([id, named]) => {
  const all = places.filter((p) => p.region === id && major.includes(p.slug));
  const b = boundsOf(all);
  const size = Math.max(b.x1 - b.x0, b.y1 - b.y0) + 140;
  return {
    id, named, all,
    links: all.filter((p) => towns[p.slug]).slice(0, 6),
    view: { x: (b.x0 + b.x1 - size) / 2, y: (b.y0 + b.y1 - size) / 2, size },
  };
});

export default function Counties({ data }) {
  const { E } = data;
  const { ref, step, play, go } = useAutoStep(views.length, 2500);
  const i = step % views.length;
  const now = views[i];
  const copy = data.counties[i] || {};
  const { x, y, size } = now.view;
  const fs = size / 24;

  return (
    <div className="ct" ref={ref} data-play={play || undefined}>
      <div className="ct-photos" aria-hidden="true">
        {views.map((v, k) => <Image key={v.id} src={data.counties[k]?.image} alt={data.counties[k]?.imageAlt ?? ""} fill sizes="100vw" data-on={k === i || undefined} data-was={k === (i + views.length - 1) % views.length || undefined} />)}
        <E.Image path={`counties.${i}.image`} />
      </div>

      <div className="wrap ct-body">
        <header className="ct-head">
          <p className="ar-kicker"><E.Text path="countiesKicker" /></p>
          <h2 id="hb-reg-h"><E.Text path="countiesTitle" /><em><E.Text path="countiesTitleEm" /></em></h2>
        </header>

        <div className="ct-info" key={now.id} id="ct-panel">
          <h3><E.Text path={`counties.${i}.name`} /></h3>
          <p><E.Text path={`counties.${i}.intro`} /></p>
          <ul>{now.links.map((p, k) => <li key={p.slug} style={{ "--k": k }}><Link href={areaPath(p.slug)}>{p.name}</Link></li>)}</ul>
          <Link className="x-btn x-btn-white" href={areaPath(now.id)}><E.Text path={`counties.${i}.explore`} /> <Icon name="arrow" size={18} /></Link>
        </div>

        <figure className="ct-map" key={`map-${now.id}`}>
          <svg viewBox={`${x} ${y} ${size} ${size}`} role="img" aria-label={`Illustrative map of the places covered in ${copy.name}`}>
            <path className="ct-zone" d={zones[now.id].d} pathLength="100" />
            {now.all.map((p, k) => { const [a, b] = proj(p); return <circle key={p.slug} className="ct-dot" cx={a} cy={b} r={size / (towns[p.slug] ? 85 : 150)} style={{ "--k": k }} />; })}
            {now.named.map((slug, k) => {
              const p = now.all.find((q) => q.slug === slug);
              const [a, b] = proj(p);
              return <text key={slug} x={a} y={b - fs * 0.75} style={{ fontSize: fs, "--k": k }}>{p.name}</text>;
            })}
          </svg>
          <figcaption><b><E.Text path={`counties.${i}.count`} /></b><E.Text path={`counties.${i}.countText`} /></figcaption>
        </figure>

        <div className="ct-tabs" role="group" aria-label="Choose a county">
          {views.map((v, k) => (
            <button key={v.id} type="button" aria-pressed={k === i} aria-controls="ct-panel" onClick={() => go(k)}>
              <i aria-hidden="true" />
              <small>0{k + 1} · <E.Text path={`counties.${k}.word`} /></small>
              <b><E.Text path={`counties.${k}.name`} /></b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
