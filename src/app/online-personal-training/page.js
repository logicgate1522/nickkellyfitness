import Link from "next/link";
import { CallMock } from "@/components/Blocks";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { FaqList, FinalCta, JsonLd, PageHero, SectionHead } from "@/components/sections";
import { onlineServices } from "@/lib/content";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";

const description = "Online personal training for over-40s with Nick Kelly: live one-to-one sessions, personalised programmes and weekly check-ins, wherever you are.";

export const metadata = pageMeta({ title: "Online Personal Trainer for Over 40s", description, path: "/online-personal-training" });

const faqs = [
  { q: "What do I need to train online?", a: "A phone, tablet or laptop with a camera, a little space and whatever equipment you have. We'll plan around it, including none." },
  { q: "I'm not confident with technology.", a: "That's common. We'll set it up together before your first session." },
  { q: "I live abroad or in a different time zone.", a: "Get in touch with your location and preferred times, and we'll see what works." },
  { q: "Are online classes running now?", a: "Not yet announced. Register your interest and you'll be told when dates are confirmed." },
];

export default function Online() {
  return (
    <>
      <PageHero
        crumbs={[["Online coaching", "/online-personal-training"]]}
        eyebrow="Online personal coaching"
        title="Expert coaching. Wherever you are."
        lead="Personalised fitness, strength and wellbeing support with Nick Kelly, from the comfort of your own home. No geographical restrictions on enquiries."
        video="talk"
        alt="Nick Kelly coaching online"
        chip="Wherever you are"
        train="online"
        cta="Request an online consultation"
        wa="online"
      />
      <JsonLd data={serviceSchema("Online personal training", description, "/online-personal-training", "Worldwide")} />

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What's available" title="Choose the support that suits you." />
          <div className="cards">
            {Object.entries(onlineServices).map(([slug, s], i) => (
              <Reveal key={slug} delay={i * 90}>
                <div className="card">
                  {s.upcoming && <span className="status-pill">Register interest</span>}
                  <h3>{s.name}</h3>
                  <p>{s.lead}</p>
                  <Link className="text-link" href={`/online-personal-training/${slug}`}>{s.upcoming ? "See what's planned" : "Explore"} <Icon name="arrow" size={16} /></Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal><CallMock /></Reveal>
          <div>
            <SectionHead eyebrow="Live, personal, on screen" title="It feels like I'm in the room." >
              You&apos;re coached in real time. I watch your technique, correct it and encourage you, around the space and equipment you actually have.
            </SectionHead>
            <ul className="checks"><li><Icon name="check" size={20} /> No travel, no commute, no waiting around</li><li><Icon name="check" size={20} /> Sessions planned in advance, so none of the time is wasted</li><li><Icon name="check" size={20} /> Weekly check-ins and honest adjustments</li></ul>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap">
          <SectionHead eyebrow="How it works" title="The same standard, on screen." />
          <div className="promises">
            {[["chat", "1. We talk", "A free call about your goals, routine, space and equipment."], ["calendar", "2. You get a plan", "A personalised programme, with live sessions if you want them."], ["people", "3. We check in", "Regular reviews, adjustments and accountability."]].map(([icon, t, d], i) => (
              <Reveal key={t} delay={i * 100} className="promise"><Icon name={icon} size={28} /><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
          <EnquireButton train="online">Start with a free consultation <Icon name="arrow" /></EnquireButton>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap narrow">
          <SectionHead eyebrow="Questions" title="Training online." center />
          <FaqList items={faqs} />
        </div>
      </section>
      <JsonLd data={faqSchema(faqs)} />
      <FinalCta title="Wherever you are, you can still work with me." train="online" wa="online" />
    </>
  );
}
