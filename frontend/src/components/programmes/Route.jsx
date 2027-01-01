"use client";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";
import { CTA } from "@/lib/cta";
import { steps } from "@/lib/content";

const MS = 2600;

// /packages: "How to get started" as a route of four steps (block "packages-steps"; lib/content.js is the seed).
const defaults = {
  kicker: "How to get started",
  title: "Four calm,",
  titleEm: "simple steps.",
  lead: "A flexible, effective approach to help you build strength, improve your health and feel better every day.",
  steps: steps.map(([title, text]) => ({ title, text })),
  cta: CTA,
};

export default function Route() {
  const { data, hidden, E, editButton } = useCms("packages-steps", defaults, { label: "Programmes page: how to get started" });
  const count = data.steps.length;
  const { ref, step, still, go } = useAutoStep(count, MS, 0.3);
  if (hidden) return null;
  const at = still ? count - 1 : step;
  return (
    <section className="pg-sec pg-steps" aria-labelledby="pg-steps-h">
      {editButton}
      <div className="wrap">
        <div className="pg-head"><p className="pg-kicker"><E.Text path="kicker" /></p><h2 id="pg-steps-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
        <div className="pg-route" ref={ref}>
          <ol>
            {data.steps.map((s, i) => (
              <li key={i} data-on={i === at} data-done={i <= at} onMouseEnter={() => go(i)}>
                <span className="pg-num" aria-hidden="true">{i + 1}</span>
                <h3><E.Text path={`steps.${i}.title`} /></h3>
                <p><E.Text path={`steps.${i}.text`} multiline /></p>
                <E.Item path="steps" index={i} />
              </li>
            ))}
            <E.Add path="steps" label="Add step" />
          </ol>
        </div>
        <div className="pg-actions pg-mid"><EnquireButton className="pg-btn"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton></div>
      </div>
    </section>
  );
}
