"use client";

import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import Icon from "@/components/Icon";
import PhotoBand from "@/components/PhotoBand";
import Reveal from "@/components/Reveal";
import SectionCta from "@/components/SectionCta";
import { Answer, Credentials } from "@/components/Trust";
import { heroDefaults, PageHero, SectionHead } from "@/components/sections";
import { services } from "@/lib/content";
import { useStable } from "@/lib/useStable";

/* One service page (/<service>): ONE block per service, "service-<slug>", whose defaults are that service's
   original copy from lib/content.js (the seed, R9). Everything the page shows is edited in place. */
// R29: the H1 names the service (its keyword) and keeps the original line after it. lib/content.js keeps the line.
const KEYWORD_H1 = {
  "home-personal-training": "Home personal training: the training comes to you.",
  "personal-training-over-40": "Personal training over 40: training that respects where you are now.",
  "personal-training-over-50": "Personal training over 50. Stay strong. Keep moving. Enjoy life.",
  "strength-and-mobility": "Strength and mobility coaching. Move freely. Lift confidently.",
  "healthy-ageing": "Healthy ageing coaching: your later years deserve your strength.",
  "partner-training": "Partner training at home. Two people. One habit that sticks.",
  "outdoor-personal-training": "Outdoor personal training: train outside, coached privately.",
  "weight-management-support": "Weight management support: steady habits, not crash diets.",
};

export function serviceCopy(slug) {
  const s = services[slug];
  const related = Object.entries(services).filter(([k]) => k !== slug).slice(0, 4);
  return {
    ...heroDefaults,
    crumbs: [{ label: "Private training", href: "/private-personal-training" }, { label: s.name, href: `/${slug}` }],
    eyebrow: s.eyebrow,
    title: KEYWORD_H1[slug] || s.h1,
    lead: s.lead,
    answerQ: s.answer?.[0] || "",
    answerA: s.answer?.[1] || "",
    answerCta: "Want a straight answer for your situation? Ask me, it's free.",
    benefits: s.benefits.map(([title, text]) => ({ title, text })),
    ctaInterested: `Interested in ${s.name.toLowerCase()}? Start with a free call.`,
    ctaQuestions: "Have questions? I reply personally.",
    aboutEyebrow: "How it works for you",
    aboutTitle: `About ${s.name.toLowerCase()}`,
    body: [...s.body],
    relatedTitle: "Also worth a look",
    related: related.map(([k, r]) => ({ href: `/${k}`, name: r.name, lead: r.lead })),
  };
}

export default function ServiceBody({ slug, video }) {
  const s = services[slug];
  const defaults = useStable(serviceCopy(slug));
  const { data, hidden, E, editButton, editMode } = useCms(`service-${slug}`, defaults, { label: `Service page: ${s.name}` });
  if (hidden) return null;
  const copy = { ...data, E, editMode };
  const cta = <E.Text path="cta" />;
  return (
    <>
      {editButton}
      <div className="stk-hero">
        <PageHero data={copy} video={video} train="home" goal={s.goal} service={s.name} />
        <Credentials />
      </div>

      {data.answerQ ? (
        <Answer q={<E.Text path="answerQ" />} ctaText={<E.Text path="answerCta" />} ctaLabel={cta}><E.Text path="answerA" multiline /></Answer>
      ) : null}

      <section className="section">
        <div className="wrap">
          <div className="cards">
            {data.benefits.map((b, i) => (
              <Reveal key={i} delay={i * 100}><div className="card"><E.Item path="benefits" index={i} /><h2 className="card-t"><E.Text path={`benefits.${i}.title`} /></h2><p><E.Text path={`benefits.${i}.text`} multiline /></p></div></Reveal>
            ))}
            <E.Add path="benefits" label="Add benefit" />
          </div>
          <PhotoBand />
          <SectionCta text={<E.Text path="ctaInterested" />} label={cta} service={s.name} />
        </div>
        <div className="wrap"><SectionCta text={<E.Text path="ctaQuestions" />} label={cta} service={s.name} /></div>
      </section>

      <section className="section section-soft">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow={<E.Text path="aboutEyebrow" />} title={<E.Text path="aboutTitle" />} />
            <Reveal className="prose">
              {data.body.map((p, i) => <p key={i}><E.Item path="body" index={i} /><E.Text path={`body.${i}`} multiline /></p>)}
              <E.Add path="body" label="Add paragraph" />
            </Reveal>
          </div>
          <div>
            <h2 className="eyebrow"><E.Text path="relatedTitle" /></h2>
            <ul className="link-rows">
              {data.related.map((r, i) => (
                <li key={i}><E.Item path="related" index={i} /><Link href={r.href}><h3><E.Text path={`related.${i}.name`} /></h3><p><E.Text path={`related.${i}.lead`} /></p><Icon name="arrow" /><E.Link path={`related.${i}.href`} /></Link></li>
              ))}
              <E.Add path="related" label="Add related page" />
            </ul>
          </div>
        </div>
        <div className="wrap"><SectionCta text={<E.Text path="ctaQuestions" />} label={cta} service={s.name} /></div>
      </section>
    </>
  );
}
