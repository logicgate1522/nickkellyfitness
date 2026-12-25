"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { places, towns, areaPath } from "@/lib/areas";
import { HUB, miles } from "@/lib/geo";

// Positions on the map disc, with Axminster at the centre (approximate, like the coordinates themselves).
const at = (p) => [(p.lng - HUB.lng) * 0.633 * 900, (HUB.lat - p.lat) * 900];
const find = (slug) => places.find((p) => p.slug === slug);
const inDisc = places.filter((p) => towns[p.slug] && Math.hypot(...at(p)) < 195);

const shows = [
  ["axminster", "Axminster", "Home base", "/photos/client-window.jpg"],
  ["honiton", "Honiton", "Under the Blackdown Hills", "/photos/client-garden-floor.jpg"],
  ["sidmouth", "Sidmouth", "Seafront and Sid valley", "/photos/coast-bands.jpg"],
  ["lyme-regis", "Lyme Regis", "Hills above the bay", "/photos/coast-press.jpg"],
].map(([slug, name, line, photo]) => ({ slug, name, line, photo, place: find(slug) }));

// What arrives with every session: each takes a turn in the dial.
export default function HeroStage({ children }) {
  const { ref, step, play, still, go } = useAutoStep(shows.length, 4200);
  const i = step % shows.length;
  const now = shows[i];
  const [x, y] = at(now.place);
  const dist = Math.round(miles(HUB, now.place));
  // Where the selected pin lands on screen once the disc is flattened.
  const px = 495 + x, py = 512 + y * 0.46;

  const tilt = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const level = (e) => { e.currentTarget.style.setProperty("--mx", 0); e.currentTarget.style.setProperty("--my", 0); };

  return (
    <div className="wrap hb-grid" ref={ref} data-play={play || undefined}>
      <div className="hb-copy">
        {children}
        <div className="hx-rail" role="group" aria-label="Show a town">
          {shows.map((s, k) => (
            <button key={s.slug} type="button" aria-pressed={k === i} onClick={() => go(k)}>
              <b>{s.name}</b>
              <small>{k ? `About ${Math.round(miles(HUB, s.place))} miles` : "Home base"}</small>
              <i />
            </button>
          ))}
        </div>
      </div>
      <div className="hx" onPointerMove={tilt} onPointerLeave={level}>
      <svg className="hx-art" viewBox="0 0 720 640" aria-hidden="true">
        <defs>
          <radialGradient id="hx-floor"><stop offset="0" stopColor="#008cff" stopOpacity=".75" /><stop offset="1" stopColor="#080808" stopOpacity=".15" /></radialGradient>
        </defs>


        {/* the map floor */}
        <g transform="translate(495 512) scale(1 .46)">
          <circle className="hx-edge" r="212" />
          <circle r="212" fill="url(#hx-floor)" />
          {[70, 140].map((r) => <circle key={r} className="hx-ring" r={r} />)}
          {[0, 1, 2].map((k) => <circle key={k} className="hx-ripple" r="212" style={{ "--k": k }} />)}
          <path className="hx-radar" d="M0 0L212 0A212 212 0 0 0 150-150Z" />
          {inDisc.map((p) => { const [a, b] = at(p); return <circle key={p.slug} className="hx-town" cx={a} cy={b} r="5" />; })}
          {x || y ? <path key={now.slug} className="hx-route" d={`M0 0Q${x / 2 - y * 0.35} ${y / 2 + x * 0.35} ${x} ${y}`} pathLength="100" /> : null}
          {!still && (x || y) ? (
            <circle key={`run-${now.slug}`} className="hx-spark" r="8"><animateMotion dur="1.8s" repeatCount="indefinite" path={`M0 0Q${x / 2 - y * 0.35} ${y / 2 + x * 0.35} ${x} ${y}`} /></circle>
          ) : null}
          <circle className="hx-hub" r="11" />
          <circle key={`p${now.slug}`} className="hx-pulse" cx={x} cy={y} r="18" />
          <circle className="hx-pin" cx={x} cy={y} r="10" />
        </g>
      </svg>

      <div className="hx-portal">
        <span className="hx-frame" aria-hidden="true" />
        <Link href={areaPath(now.slug)} aria-label={`Home personal trainer in ${now.name}`}>
          {shows.map((s, k) => <Image key={s.slug} src={s.photo} alt="" fill sizes="(max-width: 1100px) 60vw, 320px" loading="eager" data-on={k === i || undefined} data-was={k === (i + shows.length - 1) % shows.length || undefined} />)}
          <span className="hx-cap" key={now.slug}><small>{dist ? `About ${dist} miles from base` : "Home base"}</small><b>{now.name}</b></span>
          <span className="hx-go" aria-hidden="true"><Icon name="arrow" size={20} /></span>
        </Link>
      </div>

      </div>
    </div>
  );
}
