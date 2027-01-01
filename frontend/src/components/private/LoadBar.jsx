"use client";
import { useCms } from "@/components/cms/useCms";
import useAutoStep from "./useAutoStep";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import StepFilm from "./StepFilm";
import { CTA } from "@/lib/cta";
import { steps } from "@/lib/content";

const MS = 1600;

// Getting started in steps (block "private-steps"; lib/content.js is the seed). The current step is highlighted on a timer.
const defaults = {
  kicker: "How to get started",
  title: "Getting started,",
  titleEm: "one step at a time.",
  stepLabel: "Step",
  steps: steps.map(([title, text]) => ({ title, text })),
  cta: CTA,
};

export default function LoadBar() {
  const { data, hidden, E, editButton } = useCms("private-steps", defaults, { label: "Private training page: how to get started" });
  const count = data.steps.length;
  const { ref, step, play } = useAutoStep(count, MS);
  if (hidden) return null;
  return (
    <section className="pt-sec pt-load" ref={ref} aria-labelledby="pt-load-h">
      {editButton}
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker"><E.Text path="kicker" /></p>
          <h2 id="pt-load-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        </div>

        <StepFilm clips={["talk", "bands", "kettlebell", "bandpull"]} active={step} />

        <ol className="pt-sets">
          {data.steps.map((_, i) => (
            <li key={i} data-on={i <= step} data-now={i === Math.min(step, count - 1)}>
              <span><E.Text path="stepLabel" /> {i + 1}</span><h3><E.Text path={`steps.${i}.title`} /></h3><p><E.Text path={`steps.${i}.text`} multiline /></p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
              <E.Item path="steps" index={i} />
            </li>
          ))}
          <E.Add path="steps" label="Add step" />
        </ol>
        <EnquireButton className="x-btn x-btn-primary" train="home"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </section>
  );
}
