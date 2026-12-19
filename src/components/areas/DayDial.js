"use client";
import Image from "next/image";
import { useState } from "react";
import useAutoStep from "../private/useAutoStep";
import { Clock } from "./Bridges";

const times = [
  { key: "Early mornings", hour: 7, where: "Indoors", text: "A focused start before the day gets going, in whichever room has a little clear space.", photo: "/photos/client-pushup-home.jpg", angle: -62 },
  { key: "Lunchtimes", hour: 12.5, where: "In the garden", text: "A break that leaves you sharper for the afternoon, out in the fresh air.", photo: "/photos/client-garden-floor.jpg", angle: 0 },
  { key: "Later in the day", hour: 18, where: "Mobility outside", text: "Unwind shoulders, hips and back once work is done, out by the quiet lanes.", photo: "/photos/client-mobility.jpg", angle: 62 },
];

// The sun crosses the sky to whichever part of the day is chosen; the light and the picture change with it.
export default function DayDial({ local, goal }) {
  const [pick, setPick] = useState(null);
  const { ref, step, still } = useAutoStep(times.length, 3800);
  const i = pick ?? (still ? 1 : step);
  return (
    <section className="ar-sec ax-day" data-t={i} ref={ref} aria-labelledby="ax-day-h">
      <div className="wrap ax-day-grid br-has">
        <div>
          <p className="ar-kicker">A session on your doorstep</p>
          <h2 id="ax-day-h">Pick your <em>time of day.</em></h2>
          <p className="ar-sub">{goal} {local}</p>
          <div className="ax-times">
            {times.map((t, k) => (
              <button key={t.key} type="button" aria-pressed={k === i} onClick={() => setPick(k)}>
                <b>{t.key}</b><span>{t.where}</span>
              </button>
            ))}
          </div>
        </div>
        <Clock hour={times[i].hour} />
        <div className="ax-sky">
          <div className="ax-arc" aria-hidden="true"><span style={{ rotate: `${times[i].angle}deg` }}><i /></span></div>
          <div className="ax-frame">
            {times.map((t, k) => <Image key={t.key} src={t.photo} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" data-on={k === i} />)}
          </div>
          <p className="ax-note" key={i}>{times[i].text}</p>
        </div>
      </div>
    </section>
  );
}
