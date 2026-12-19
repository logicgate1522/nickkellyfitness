import Image from "next/image";
import VideoLoop from "../motion/VideoLoop";
import Stairs from "./Stairs";
import DoorSwitch from "./DoorSwitch";
import { Bubbles, Dig, Scales } from "./Bridges";
import { Around, Book, Crumbs, HeroActions } from "./Shared";

// An ammonite for the Jurassic Coast: a logarithmic spiral with a chamber wall at intervals.
const END = 16;
const at = (t) => { const r = 192 * Math.exp(0.115 * (t - END)); return [200 + r * Math.cos(t), 200 + r * Math.sin(t)]; };
const pt = (t) => at(t).map((n) => n.toFixed(1)).join(" ");
const shell = "M" + Array.from({ length: 161 }, (_, i) => pt((i / 160) * END)).join("L");
const walls = Array.from({ length: 22 }, (_, i) => { const t = 9.9 + i * 0.29; const [x, y] = at(t - 2 * Math.PI + 0.35); return `M${pt(t)}Q${x.toFixed(1)} ${y.toFixed(1)} ${pt(t - 2 * Math.PI)}`; });
const bubbles = [["/photos/coast-press.jpg", 2, 70], ["/photos/client-bosu.jpg", 76, 3], ["/photos/kit-coast.jpg", 79, 74]];

export default function LymeRegis({ town, neighbours, faqs, crumbs }) {
  return (
    <>
      <section className="ar-hero ly-hero">
        <div className="wrap ly-grid br-has">
          <div>
            <Crumbs items={crumbs} />
            <p className="ar-kicker">Private coaching in Lyme Regis</p>
            <h1 className="ly-h1">Your personal trainer in <em>Lyme Regis.</em></h1>
            <p className="ar-lead">Experienced, personalised fitness coaching for the over-40s, delivered in the privacy of your own home.</p>
            <HeroActions town="Lyme Regis" ghost="x-btn-ghost" />
          </div>
          <Bubbles />
          <div className="ly-shell">
            <svg viewBox="0 0 400 400" aria-hidden="true">
              <path className="ly-spiral" d={shell} pathLength="100" />
              {walls.map((d, i) => <path key={i} className="ly-wall" d={d} pathLength="100" style={{ "--i": i }} />)}
            </svg>
            <div className="ly-core"><VideoLoop name="jetty" label="Nick Kelly training with resistance bands on a jetty by the sea" eager /></div>
            {bubbles.map(([src, x, y], i) => (
              <span key={src} className="ly-bubble" style={{ left: `${x}%`, top: `${y}%`, "--i": i }}><Image src={src} alt="" fill sizes="120px" loading="eager" /></span>
            ))}
          </div>
        </div>
      </section>

      <Stairs intro={`${town.angle} ${town.goal}`} />
      <DoorSwitch local={town.local} />

      <Book town={town} photo="/photos/client-window.jpg" position="50% 40%" bridge={<Scales />} />
      <Around slug="lyme-regis" name="Lyme Regis" neighbours={neighbours} faqs={faqs} bridge={<Dig />} fx="spin" />
    </>
  );
}
