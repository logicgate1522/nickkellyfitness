"use client";
import SectionCta from "../SectionCta";
import useAutoStep from "./useAutoStep";
import { sessionSteps } from "../Blocks";
import StepFilm from "./StepFilm";

const MS = 2250;

// The session in four steps. The current step is highlighted on a timer.
export default function SessionClock() {
  const { ref, step, play } = useAutoStep(sessionSteps.length, MS);
  return (
    <section className="pt-sec pt-clock" ref={ref} aria-labelledby="pt-clock-h" data-play={play}>
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker">A session, step by step</p>
          <h2 id="pt-clock-h">You carry on with your day. <em>I do the rest.</em></h2>
        </div>

        <StepFilm clips={["kettlebell", "meet-nick", "jetty", "talk"]} active={step} />

        <ol className="pt-stages">
          {sessionSteps.map(([t, d], i) => (
            <li key={t} data-on={i === step} data-done={i < step}>
              <span>0{i + 1}</span><h3>{t}</h3><p>{d}</p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
            </li>
          ))}
        </ol>
        <SectionCta text="That's a session. Book your free consultation." train="home" />
      </div>
    </section>
  );
}
