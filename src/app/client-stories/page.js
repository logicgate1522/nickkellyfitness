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
        image="/images/nick-seafront-session.jpg"
        alt="Nick Kelly training outdoors by the sea"
        cta="Start your own journey"
      />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Testimonials" title="What changes when coaching fits your life." />
          <div className="cards">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 100}>
                <figure className="card">
                  <p className="eyebrow">{t.tag}</p>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption><strong>{t.name}</strong></figcaption>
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
