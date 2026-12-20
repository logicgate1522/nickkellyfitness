import { FaqList, FinalCta, JsonLd, PageHero } from "@/components/sections";
import { faqs } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Fitness level, equipment, travel area, session length, online coaching and cost: answers before you enquire.",
  path: "/faqs",
});

const groups = [...new Set(faqs.map((f) => f.group))];
const id = (g) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Faqs() {
  return (
    <>
      <PageHero video="talk" crumbs={[["FAQs", "/faqs"]]} eyebrow="Questions" title="Good questions, straight answers." lead="If yours isn't here, just ask. A message is enough." cta="Ask a question" />
      <JsonLd data={faqSchema(faqs)} />
      <section className="section">
        <div className="wrap narrow">
          <nav className="fq-nav" aria-label="Question topics">{groups.map((g) => <a key={g} href={`#${id(g)}`}>{g}</a>)}</nav>
          {groups.map((g) => (
            <div key={g} id={id(g)} className="fq-group">
              <h2>{g}</h2>
              <FaqList items={faqs.filter((f) => f.group === g)} />
            </div>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
