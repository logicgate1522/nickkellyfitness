"use client";
import Image from "next/image";
import useAutoStep from "../private/useAutoStep";
import { Pulse } from "./Bridges";

const tasks = [
  ["Stairs", "Up to bed without holding your breath. Step-ups, squats and lunges build the legs.", "/photos/group-lunges.jpg"],
  ["Slopes", "Broad Street and back. Stamina work that makes the gradient feel kinder.", "/photos/coast-look.jpg"],
  ["Shopping", "Bags in both hands, up the hill. Grip, back and core strength for real loads.", "/photos/client-garden-floor.jpg"],
];
const feet = [[95, 270], [245, 205], [395, 140]];

// A figure takes the steps one at a time; each step is something Lyme asks of you every day.
export default function Stairs({ intro }) {
  const { ref, step, still, go } = useAutoStep(tasks.length, 3000);
  const i = still ? 2 : step;
  return (
    <section className="ar-sec ly-stairs-sec" ref={ref} aria-labelledby="ly-stairs-h">
      <div className="wrap">
        <div className="ar-head ar-mid" data-a="up">
          <p className="ar-kicker">Everyday strength</p>
          <h2 id="ly-stairs-h">Make the hills <em>feel smaller.</em></h2>
          <p className="ar-sub">{intro}</p>
        </div>
        <div className="ly-stairs br-has">
          <svg viewBox="0 0 480 340" aria-hidden="true">
            {[0, 1, 2].map((k) => <rect key={k} className="ly-step" data-on={k <= i} x={20 + k * 150} y={270 - k * 65} width="146" height={60 + k * 65} rx="14" />)}
            <g className="ly-man" style={{ translate: `${feet[i][0]}px ${feet[i][1]}px` }}>
              <g key={i} className="ly-hop">
                <circle cx="0" cy="-92" r="13" />
                <path d="M0-78v38M0-40l-16 40M0-40l18 20-4 20M0-68l-20 26M0-68l20 26" />
                {i === 2 && <path className="ly-bags" d="M-30-42h20l-3 22h-14zM10-42h20l-3 22h-14z" />}
              </g>
            </g>
          </svg>
          <Pulse />
          <ol>
            {tasks.map(([title, text, photo], k) => (
              <li key={title} data-on={k === i}>
                <button type="button" aria-pressed={k === i} onClick={() => go(k)}>
                  <span className="ly-ph"><Image src={photo} alt="" fill sizes="96px" /></span>
                  <span><b>{title}</b><small>{text}</small></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
