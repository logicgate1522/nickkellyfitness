"use client";
import useAutoStep from "./useAutoStep";
import { sessionSteps } from "../Blocks";

const MS = 2250;

const Kettlebell = () => <g className="st-kit"><path d="M-7-8a7 8 0 0 1 14 0" /><circle cx="0" cy="3" r="11" /></g>;
const Dumbbell = () => <g className="st-kit"><path d="M-12 0h24M-12-8v16M12-8v16" /></g>;
const Ball = () => <g className="st-kit"><circle r="11" /><path d="M-9-5q9 7 18 0" /></g>;

// A stick person who squats and presses. Two drawn poses, swapped on a beat.
function Athlete({ x, late }) {
  return (
    <g transform={`translate(${x} 0)`} className={`st-athlete${late ? " st-late" : ""}`}>
      <g className="st-up"><circle cx="0" cy="205" r="11" /><path d="M0 217v42l-13 39M0 259l13 39M0 228l-18-14v-30M0 228l18-14v-30M-28 184h20M8 184h20" /></g>
      <g className="st-down"><circle cx="0" cy="232" r="11" /><path d="M0 244v30l-22 4 6 20M0 274l22 4-6 20M0 254l-20 6 4-18M0 254l20 6-4-18M-26 242h20M6 242h20" /></g>
    </g>
  );
}

// The session as a little story that plays itself: pack the van, drive over, train, drive home.
export default function SessionClock() {
  const { ref, step, play } = useAutoStep(sessionSteps.length, MS);
  return (
    <section className="pt-sec pt-clock" ref={ref} aria-labelledby="pt-clock-h" data-play={play}>
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker">A session, step by step</p>
          <h2 id="pt-clock-h">You carry on with your day. <em>I do the rest.</em></h2>
        </div>

        <svg className="st" viewBox="0 0 700 340" data-s={step} aria-hidden="true">
          <circle className="st-sun" cx="80" cy="66" r="26" />
          <g className="st-cloud"><path d="M180 70h70a18 18 0 0 0-8-30 26 26 0 0 0-48-4 18 18 0 0 0-14 34z" /></g>
          <rect className="st-road" x="0" y="300" width="700" height="40" />
          <path className="st-lane" d="M0 320h700" />

          {/* the client's home */}
          <g className="st-house">
            <path className="st-wall" d="M520 170h140v130H520z" />
            <path className="st-roof" d="M505 175l85-70 85 70z" />
            <rect className="st-win" x="535" y="195" width="34" height="34" rx="4" />
            <rect className="st-win" x="612" y="195" width="34" height="34" rx="4" />
            <rect className="st-hall" x="573" y="245" width="34" height="55" />
            <rect className="st-door" x="573" y="245" width="34" height="55" />
          </g>

          {/* 1. kit hops into the van */}
          {step === 0 && (
            <g className="st-load">
              {[Kettlebell, Dumbbell, Ball].map((Item, i) => (
                <g key={i} className="st-hop" style={{ "--i": i }} transform={`translate(${270 + i * 44} 286)`}><Item /></g>
              ))}
            </g>
          )}

          {/* 3. the session */}
          <g className="st-train">
            <Athlete x={350} />
            <Athlete x={450} late />
            <g transform="translate(400 92)">
              <circle className="st-track" r="40" />
              {step === 2 && <circle className="st-fill" r="40" pathLength="100" transform="rotate(-90)" style={{ animationDuration: `${MS}ms` }} />}
              <text y="4">45</text>
              <text className="st-small" y="20">MIN</text>
            </g>
          </g>

          {/* 4. job done */}
          <g className="st-done" transform="translate(590 70)">
            <circle r="24" /><path d="M-10 1l7 7 13-15" />
          </g>

          <g className="st-van">
            <path className="st-speed" d="M-50 244h34M-64 262h46M-44 280h28" />
            <g className="st-body">
              <path className="st-shell" d="M0 214q0-10 10-10h112v82H0z" />
              <path className="st-cab" d="M122 224h34l28 32v30h-62z" />
              <path className="st-glass" d="M130 232h22l19 23h-41z" />
              <rect className="st-stripe" x="0" y="264" width="184" height="8" />
              <text x="60" y="250">NK FITNESS</text>
            </g>
            {[38, 146].map((x) => (
              <g key={x} transform={`translate(${x} 288)`}><g className="st-wheel"><circle r="16" /><path d="M-9 0h18M0-9v18" /></g></g>
            ))}
          </g>
        </svg>

        <ol className="pt-stages">
          {sessionSteps.map(([t, d], i) => (
            <li key={t} data-on={i === step} data-done={i < step}>
              <span>0{i + 1}</span><h3>{t}</h3><p>{d}</p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
