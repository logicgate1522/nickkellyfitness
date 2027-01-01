"use client";

import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { SectionHead } from "@/components/sections";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { steps } from "@/lib/content";

// "How to get started": the same four steps wherever they appear (shared block, R5).
const defaults = {
  eyebrow: "How to get started",
  title: "Four calm, simple steps.",
  lead: "A flexible, effective approach to help you build strength, improve your health and feel better every day.",
  cta: CTA,
  steps: steps.map(([title, text]) => ({ title, text })),
};

export default function Steps() {
  const { data, hidden, E, editButton } = useCms("steps", defaults, { label: "How to get started (site-wide)", shared: true });
  if (hidden) return null;
  return (
    <section className="section">
      {editButton}
      <div className="wrap steps-grid">
        <div className="steps-intro">
          <SectionHead eyebrow={<E.Text path="eyebrow" />} title={<E.Text path="title" />}>
            <E.Text path="lead" />
          </SectionHead>
          <Reveal><EnquireButton><E.Text path="cta" /> <Icon name="arrow" /></EnquireButton></Reveal>
        </div>
        <ol className="steps">
          {data.steps.map((step, i) => (
            <Reveal as="li" key={i}>
              <E.Item path="steps" index={i} />
              <span className="step-no">0{i + 1}</span>
              <h3><E.Text path={`steps.${i}.title`} /></h3>
              <p><E.Text path={`steps.${i}.text`} multiline /></p>
            </Reveal>
          ))}
          <E.Add path="steps" label="Add step" />
        </ol>
      </div>
    </section>
  );
}
