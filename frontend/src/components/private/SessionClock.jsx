"use client";
import { useCms } from "@/components/cms/useCms";
import SectionCta from "../SectionCta";
import useAutoStep from "./useAutoStep";
import { sessionSteps } from "../Blocks";
import StepFilm from "./StepFilm";
import { CTA } from "@/lib/cta";

const MS = 2250;

// The session in four steps (block "private-session"). The current step is highlighted on a timer.
const defaults = {
  kicker: "A session, step by step",
  title: "You carry on with your day.",
  titleEm: "I do the rest.",
  stages: sessionSteps.map(([title, text]) => ({ title, text })),
  ctaText: "That's a session. Book your free consultation.",
  cta: CTA,
};

export default function SessionClock() {
  const { data, hidden, E, editButton } = useCms("private-session", defaults, { label: "Private training page: a session, step by step" });
  const { ref, step, play } = useAutoStep(data.stages.length, MS);
  if (hidden) return null;
  return (
    <section className="pt-sec pt-clock" ref={ref} aria-labelledby="pt-clock-h" data-play={play}>
      {editButton}
      <div className="wrap">
        <div className="pt-head pt-mid">
          <p className="pt-kicker"><E.Text path="kicker" /></p>
          <h2 id="pt-clock-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
        </div>

        <StepFilm clips={["kettlebell", "meet-nick", "jetty", "talk"]} active={step} />

        <ol className="pt-stages">
          {data.stages.map((_, i) => (
            <li key={i} data-on={i === step} data-done={i < step}>
              <span>0{i + 1}</span><h3><E.Text path={`stages.${i}.title`} /></h3><p><E.Text path={`stages.${i}.text`} multiline /></p>
              {i === step && play && <i style={{ animationDuration: `${MS}ms` }} />}
              <E.Item path="stages" index={i} />
            </li>
          ))}
          <E.Add path="stages" label="Add step" />
        </ol>
        <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} train="home" />
      </div>
    </section>
  );
}
