"use client";
import { useEffect, useState } from "react";
import VideoLoop from "../motion/VideoLoop";

const cues = ["Chest up, nice and tall", "Lovely depth", "Drive through your heels", "Great. Breathe and reset"];
const CYCLE = 4000;

// A live one-to-one session: Nick on screen, with coaching cues arriving in time.
export default function CoachCall() {
  const [cue, setCue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCue((c) => (c + 1) % cues.length), CYCLE / 4);
    return () => clearInterval(id);
  }, []);

  return (
    <figure className="cc">
      <div className="cc-window">
        <div className="cc-bar"><span className="cc-live">Live</span><b>1-to-1 session</b><span className="cc-wave" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ "--i": i }} />)}</span></div>
        <div className="cc-screen">
          <VideoLoop name="talk" className="cc-full" eager />
          <p className="cc-cue" key={cue} aria-hidden="true"><b>Nick</b>{cues[cue]}</p>
        </div>
      </div>
    </figure>
  );
}
