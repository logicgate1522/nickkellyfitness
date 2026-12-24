"use client";
import { useEffect, useRef, useState } from "react";
import VideoLoop from "../motion/VideoLoop";

const cues = ["Chest up, nice and tall", "Lovely depth", "Drive through your heels", "Great. Breathe and reset"];
const CYCLE = 4000;

// Joint positions for a side-on squat, t = 0 standing to 1 at the bottom.
function pose(t) {
  const ankle = [200, 300];
  const knee = [200 + 34 * t, 232 + 10 * t];
  const hip = [198 - 42 * t, 162 + 72 * t];
  const neck = [hip[0] + 4 + 30 * t, hip[1] - 84 + 12 * t];
  const elbow = [neck[0] + 8 + 30 * t, neck[1] + 46 - 30 * t];
  const hand = [elbow[0] + 12 + 28 * t, elbow[1] + 34 - 34 * t];
  return { ankle, knee, hip, neck, elbow, hand };
}
const line = (p) => [p.ankle, p.knee, p.hip, p.neck, p.elbow, p.hand].join(" ");
const joints = ["ankle", "knee", "hip", "neck", "elbow", "hand"];

// A drawn live session: the person squats, their joints are traced and coaching cues arrive in time.
export default function CoachCall() {
  const root = useRef(null);
  const [cue, setCue] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = (s) => el.querySelector(s);
    const bones = $(".cc-bones"), body = $(".cc-body"), head = $(".cc-head"), dots = el.querySelectorAll(".cc-joint"), bar = $(".cc-depth i");
    let raf = 0, last = -1;
    const draw = (now) => {
      const phase = (now % CYCLE) / CYCLE;
      const t = (1 - Math.cos(phase * Math.PI * 2)) / 2;
      const p = pose(t);
      bones.setAttribute("points", line(p));
      body.setAttribute("points", line(p));
      head.setAttribute("cx", p.neck[0] + 4);
      head.setAttribute("cy", p.neck[1] - 26);
      joints.forEach((j, i) => { dots[i].setAttribute("cx", p[j][0]); dots[i].setAttribute("cy", p[j][1]); });
      bar.style.transform = `scaleY(${t.toFixed(3)})`;
      const c = Math.floor(((phase + 0.875) % 1) * 4);
      if (c !== last) { last = c; setCue(c); }
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(draw); });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const p = pose(0);
  return (
    <figure className="cc" ref={root}>
      <div className="cc-window">
        <div className="cc-bar"><span className="cc-live">Live</span><b>1-to-1 session</b><span className="cc-wave" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ "--i": i }} />)}</span></div>
        <div className="cc-screen">
          <svg viewBox="60 40 290 290" role="img" aria-label="Illustration of a squat being coached live on screen">
            <path className="cc-mat" d="M110 312h200" />
            <polyline className="cc-body" points={line(p)} />
            <circle className="cc-head" cx={p.neck[0] + 4} cy={p.neck[1] - 26} r="20" />
            <polyline className="cc-bones" points={line(p)} />
            {joints.map((j) => <circle key={j} className="cc-joint" cx={p[j][0]} cy={p[j][1]} r="5" />)}
          </svg>
          <span className="cc-depth" aria-hidden="true"><i /><em>Depth</em></span>
          <div className="cc-pip"><VideoLoop name="talk" eager /><span>Nick</span></div>
          <p className="cc-cue" key={cue} aria-hidden="true"><b>Nick</b>{cues[cue]}</p>
        </div>
      </div>
    </figure>
  );
}
