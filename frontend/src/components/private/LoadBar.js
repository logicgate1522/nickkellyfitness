"use client";
import useAutoStep from "./useAutoStep";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import StepFilm from "./StepFilm";
import { steps } from "@/lib/content";

const MS = 1600;

// Getting started in steps. The current step is highlighted on a timer.
export default function LoadBar() {
  const { ref, step, play } = useAutoStep(steps.length, MS);
  return (
    <section className="pt-sec pt-load" ref={ref} aria-labelledby="pt-load-h">
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker">How to get started</p>
          <h2 id="pt-load-h">Getting started, <em>one step at a time.</em></h2>
        </div>

        <StepFilm clips={["talk", "bands", "kettlebell", "bandpull"]} active={step} />

        <ol className="pt-sets">
          {steps.map(([t, d], i) => (
            <li key={t} data-on={i <= step} data-now={i === Math.min(step, steps.length - 1)}>
              <span>Step {i + 1}</span><h3>{t}</h3><p>{d}</p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
            </li>
          ))}
        </ol>
        <EnquireButton className="x-btn x-btn-primary" train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </section>
  );
}
