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
const kit = [
  ["Kettlebells", "", <g key="kettlebell"><path d="M-7-7c-6-14 20-14 14 0" /><circle cy="4" r="12" /></g>],
  ["Dumbbells", "", <path key="dumbbell" d="M-10 0h20M-13-9v18M-18-5v10M13-9v18M18-5v10" />],
  ["Exercise mats", "", <g key="mat"><rect x="-17" y="-9" width="30" height="18" rx="9" /><circle cx="9" r="9" /><circle cx="9" r="3" /></g>],
  ["Resistance bands", "", <path key="band" d="M-13-8c-10 8-2 22 13 8s23 0 13 8-24-24-26-16z" />],
  ["45 minutes", "per session", <g key="watch"><circle cy="2" r="13" /><path d="M0 2v-7M-4-15h8M0-15v4" /></g>],
];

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
          <radialGradient id="hx-floor"><stop offset="0" stopColor="#1668b8" stopOpacity=".75" /><stop offset="1" stopColor="#0a2744" stopOpacity=".15" /></radialGradient>
        </defs>

        {["M232 290 C 290 290 290 220 345 220", "M205 388 C 230 470 240 512 281 512"].map((d, k) => (
          <g key={d}>
            <path className="hx-link" d={d} />
            {!still && <circle className="hx-spark" r="5"><animateMotion dur="2.6s" begin={`${k * 1.3}s`} repeatCount="indefinite" path={d} /></circle>}
          </g>
        ))}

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
        {/* the hub in the middle: the gym that comes to you */}
        <g transform="translate(140 310)">
          {[0, 1].map((k) => <circle key={k} className="hx-wave" r="92" style={{ "--k": k }} />)}
          <circle className="hx-track" r="118" />
          <g className="hx-moons">
            {[0, 1, 2].map((k) => <circle key={k} className="hx-moon" r={k ? 4 : 7} transform={`rotate(${k * 120}) translate(0 -118)`} />)}
          </g>
          <circle className="hx-disc" r="92" />
          <circle className="hx-timer" r="92" pathLength="100" transform="rotate(-90)" />
          {kit.map(([name, line, art], k) => (
            <g key={name} className="hx-item" style={{ "--k": k }}>
              <g transform="translate(0 -14) scale(2.3)"><g className="hx-icon">{art}</g></g>
              <text className="hx-name" y={line ? 40 : 50}>{name}</text>
              {line && <text className="hx-name hx-sub" y="60">{line}</text>}
            </g>
          ))}
          <text className="hx-label" y="128">ALL KIT SUPPLIED</text>
        </g>
      </svg>

      <div className="hx-portal">
        <span className="hx-frame" aria-hidden="true" />
        <Link href={areaPath(now.slug)} aria-label={`Personal trainer in ${now.name}`}>
          {shows.map((s, k) => <Image key={s.slug} src={s.photo} alt="" fill sizes="(max-width: 1100px) 60vw, 320px" loading="eager" data-on={k === i || undefined} data-was={k === (i + shows.length - 1) % shows.length || undefined} />)}
          <span className="hx-cap" key={now.slug}><small>{dist ? `About ${dist} miles from base` : "Home base"}</small><b>{now.name}</b></span>
          <span className="hx-go" aria-hidden="true"><Icon name="arrow" size={20} /></span>
        </Link>
      </div>

      </div>
    </div>
  );
}
