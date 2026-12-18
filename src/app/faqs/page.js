import { FaqList, FinalCta, JsonLd, PageHero } from "@/components/sections";
import { faqs } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description: "Fitness level, equipment, travel area, session length, online coaching and cost: answers before you enquire.",
  path: "/faqs",
});

export default function Faqs() {
  return (
    <>
      <PageHero video="talk" crumbs={[["FAQs", "/faqs"]]} eyebrow="Questions" title="Good questions, straight answers." lead="If yours isn't here, just ask. A message is enough." cta="Ask a question" />
      <JsonLd data={faqSchema(faqs)} />
      <section className="section">
        <div className="wrap narrow"><FaqList items={faqs} /></div>
      </section>
      <FinalCta />
    </>
  );
}
