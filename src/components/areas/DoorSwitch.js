"use client";
import Image from "next/image";
import { useState } from "react";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { Key } from "./Bridges";

const rows = [["Hunting for a parking space", "Open your own front door"], ["Carrying kit down Broad Street", "Everything arrives with me"], ["Climbing home on tired legs", "Sit down where you are"], ["Training in front of strangers", "Just you and your coach"]];

// The same session two ways. It flips by itself until the reader takes the switch.
export default function DoorSwitch({ local }) {
  const [pick, setPick] = useState(null);
  const { ref, step, still } = useAutoStep(2, 4200);
  const home = pick ?? (still || step === 1);
  return (
    <section className="ar-sec ly-door" data-home={home} ref={ref} aria-labelledby="ly-door-h">
      <div className="wrap ly-door-grid br-has">
        <div>
          <p className="ar-kicker">Where I come to you</p>
          <h2 id="ly-door-h">Skip the climb <em>to a gym.</em></h2>
          <p className="ar-sub">{local}</p>
          <div className="ly-switch" role="group" aria-label="Compare">
            <button type="button" aria-pressed={!home} onClick={() => setPick(false)}>Going to a gym</button>
            <button type="button" aria-pressed={home} onClick={() => setPick(true)}>Nick at your door</button>
          </div>
          <ul className="ly-rows">
            {rows.map(([away, here], i) => (
              <li key={away} style={{ "--i": i }}>
                <span aria-hidden={home}><Icon name="x" size={18} />{away}</span>
                <span aria-hidden={!home}><Icon name="check" size={18} />{here}</span>
              </li>
            ))}
          </ul>
        </div>
        <Key />
        <div className="ly-door-art">
          <Image src="/photos/nick-courtyard.jpg" alt="Nick Kelly coaching a kettlebell press in a courtyard at home" fill sizes="(max-width: 900px) 100vw, 45vw" />
          <span className="ly-leaf" aria-hidden="true"><i /></span>
        </div>
      </div>
    </section>
  );
}
