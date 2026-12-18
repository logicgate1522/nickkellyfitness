import Link from "next/link";
import { Kit, SessionSteps, SlideBand } from "@/components/Blocks";
import CoverageChecker from "@/components/CoverageChecker";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { Equipment, FaqList, FinalCta, JsonLd, PageHero, SectionHead, Steps } from "@/components/sections";
import { faqs, services } from "@/lib/content";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";

const description = "Private personal training at your home across East Devon, West Dorset and South Somerset. All equipment supplied by a coach with 23 years' experience.";

export const metadata = pageMeta({ title: "Private Personal Training at Home | East Devon & Beyond", description, path: "/private-personal-training" });

export default function PrivateTraining() {
  return (
    <>
      <PageHero
        crumbs={[["Private training", "/private-personal-training"]]}
        eyebrow="Private personal training"
        title="Your personal trainer, at your doorstep."
        lead="Experienced, personalised coaching for the over-40s, delivered in the privacy of your own home with all equipment provided."
        train="home"
        video="bands"
        chip="Within ~45 min of Axminster"
        cta="Request local training"
      />
      <JsonLd data={serviceSchema("Private personal training", description, "/private-personal-training")} />

      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHead eyebrow="Choose your format" title="One-to-one, together, or a private group." />
            <CoverageChecker />
          </div>
          <ul className="link-rows">
            {Object.entries(services).map(([slug, s], i) => (
              <Reveal as="li" key={slug} delay={i * 50}>
                <Link href={`/${slug}`}><h3>{s.name}</h3><p>{s.lead}</p><Icon name="arrow" /></Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead eyebrow="Equipment I bring to you" title="A complete training setup, brought to your door.">
            This is a selection. Sessions are kept varied and adapted to your needs and goals.
          </SectionHead>
          <Equipment />
        </div>
      </section>

      <SlideBand words={["No gym", "No commute", "No crowds"]} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="A session, step by step" title="You carry on with your day. I do everything else." />
            <SessionSteps />
          </div>
          <Reveal><Kit /></Reveal>
        </div>
      </section>
      <Steps />

      <section className="section section-soft">
        <div className="wrap narrow">
          <SectionHead eyebrow="Questions" title="About training at home." center />
          <FaqList items={faqs.slice(1, 7)} />
        </div>
      </section>
      <JsonLd data={faqSchema(faqs.slice(1, 7))} />
      <FinalCta train="home" wa="private" />
    </>
  );
}
