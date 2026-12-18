import { SlideBand } from "@/components/Blocks";
import { FaqList, FinalCta, JsonLd, PageHero, Programmes, SectionHead, Steps } from "@/components/sections";
import { faqs } from "@/lib/content";
import { pageMeta, serviceSchema } from "@/lib/seo";

const description = "Awaken 30, Build 60 and Transform 90: structured coaching programmes for over-40s, in person or online. Talk to Nick about which fits you.";

export const metadata = pageMeta({ title: "Coaching Programmes: Awaken, Build, Transform", description, path: "/coaching-programmes" });

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        crumbs={[["Programmes", "/coaching-programmes"]]}
        eyebrow="Coaching programmes"
        title="A structured path to real results."
        lead="Three programmes, one principle: a clear plan, honest accountability and progress that lasts."
        video="kettlebell"
        chip="30 · 60 · 90 days"
        cta="Discuss the right programme"
      />
      <JsonLd data={serviceSchema("Coaching programmes", description, "/coaching-programmes")} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Choose with guidance" title="30, 60 or 90 days." center>
            You don&apos;t need to decide now. We&apos;ll work out the right fit on your free call.
          </SectionHead>
          <Programmes detailed />
        </div>
      </section>
      <SlideBand words={["Awaken", "Build", "Transform"]} />
      <Steps />
      <section className="section section-soft">
        <div className="wrap narrow">
          <SectionHead eyebrow="Questions" title="Before you choose." center />
          <FaqList items={[faqs[0], faqs[7], faqs[4], faqs[8]]} />
        </div>
      </section>
      <FinalCta title="Not sure which programme? Let's talk." />
    </>
  );
}
