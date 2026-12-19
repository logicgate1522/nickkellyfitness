"use client";
import Image from "next/image";
import useAutoStep from "../private/useAutoStep";
import { Regatta } from "./Bridges";

const panels = [
  ["Strength", "The base for everything else: getting up, carrying, climbing.", "/photos/client-overhead.jpg"],
  ["Balance", "Steady feet on shingle, steps and uneven paths.", "/photos/client-bosu.jpg"],
  ["Mobility", "Reach, turn and bend with more ease.", "/photos/client-mobility.jpg"],
  ["Together", "Train with a partner or a friend and keep each other going.", "/photos/partner-medball.jpg"],
];

// Four photographs share one row; each takes its turn to open wide.
export default function Panels({ goal }) {
  const { ref, step, play, still, go } = useAutoStep(panels.length, 3400);
  const at = still ? 0 : step;
  return (
    <section className="ar-sec sd-panels-sec" ref={ref} aria-labelledby="sd-panels-h">
      <div className="wrap">
        <div className="ar-head ar-mid" data-a="up">
          <p className="ar-kicker">Stay active for longer</p>
          <h2 id="sd-panels-h">Keep the coast path <em>yours.</em></h2>
          <p className="ar-sub">{goal}</p>
        </div>
        <ul className="sd-panels">
          {panels.map(([title, text, photo], i) => (
            <li key={title} data-on={i === at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <Image src={photo} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
                <span><b>{title}</b><em>{text}</em></span>
              </button>
              {i === at && play && <i />}
            </li>
          ))}
        </ul>
        <Regatta />
      </div>
    </section>
  );
}
