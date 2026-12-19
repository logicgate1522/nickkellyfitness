import Image from "next/image";
import Stage from "../motion/Stage";
import { Altimeter } from "./Bridges";

const trail = "M40 330 C 130 325, 150 262, 230 250 S 330 232, 370 180 S 470 160, 520 110 S 590 70, 640 52";
const stops = [
  { at: 0, x: 40, y: 330, title: "Strength", text: "Legs and hips that take a slope in their stride.", photo: "/photos/client-overhead.jpg" },
  { at: 0.4, x: 370, y: 180, title: "Stamina", text: "Keep a conversation going on the way up.", photo: "/photos/coast-press.jpg" },
  { at: 0.78, x: 640, y: 52, title: "Comfortable knees and back", text: "Enjoy the view, and the walk down again.", photo: "/photos/client-mobility.jpg" },
];

// The page's scroll drives the walk: the marker climbs, the trail fills and each milestone takes over in turn.
export default function Climb({ goal }) {
  return (
    <Stage height={260} className="hn-climb">
      <div className="wrap hn-climb-in">
        <div className="ar-head ar-mid">
          <p className="ar-kicker">Train for the hills</p>
          <h2>Climb them <em>without complaint.</em></h2>
          <p className="ar-sub">{goal}</p>
        </div>
        <div className="hn-trail br-has">
          <svg viewBox="0 0 680 360" aria-hidden="true">
            <path className="hn-ground" d={`${trail} L680 60 V360 H0 V335Z`} />
            <path className="hn-path" d={trail} />
            <path className="hn-done" d={trail} pathLength="100" />
            {stops.map((s) => <circle key={s.title} className="hn-dot" cx={s.x} cy={s.y} r="11" style={{ "--at": s.at }} />)}
            <g className="hn-walker" style={{ offsetPath: `path("${trail}")` }}><circle r="17" /><path d="M-6 5L0-7 6 5" /></g>
          </svg>
          <Altimeter />
          <ol className="hn-stops">
            {stops.map((s, i) => (
              <li key={s.title} style={{ "--at": s.at, "--to": stops[i + 1]?.at ?? 2 }}>
                <span className="hn-ph"><Image src={s.photo} alt="" fill sizes="(max-width: 900px) 100vw, 360px" /></span>
                <p><small>Milestone {i + 1}</small><b>{s.title}</b>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Stage>
  );
}
