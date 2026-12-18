import Reveal from "@/components/Reveal";
import { EnquireButton } from "@/components/Enquiry";
import { FinalCta, PageHero, SectionHead } from "@/components/sections";
import { testimonials } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Client Stories and Testimonials",
  description: "What clients say about private personal training with Nick Kelly: strength, confidence, structure and a calm, private experience.",
  path: "/client-stories",
});

export default function Stories() {
  return (
    <>
      <PageHero
        crumbs={[["Client stories", "/client-stories"]]}
        eyebrow="Client stories"
        title="In their own words."
        lead="Every starting point is different. Individual results vary with circumstances and commitment."
        video="bandpull"
        alt="Nick Kelly coaching a resistance band exercise by the sea"
        cta="Start your own journey"
      />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Testimonials" title="What changes when coaching fits your life." />
          <div className="story-wall">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 100}>
                <figure className="story">
                  <span className="story-tag">{t.tag}</span>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption><span aria-hidden="true">{t.name[0]}</span><strong>{t.name}</strong></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="actions"><EnquireButton>Start your own fitness journey</EnquireButton></p>
        </div>
      </section>
      <FinalCta title="Your story starts with a conversation." />
    </>
  );
}
