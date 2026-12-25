import Icon from "@/components/Icon";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import { FinalCta, JsonLd, PageHero } from "@/components/sections";
import { faqs } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({
  title: "Home Personal Training FAQs: Your Questions Answered",
  description: "Answers about home personal training with Nick Kelly: he comes to you, fitness level, equipment, travel area, session length and online coaching.",
  path: "/faqs",
});

const groups = [...new Set(faqs.map((f) => f.group))];
const id = (g) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function Faqs() {
  return (
    <div className="stk">
      <PageHero video="talk" crumbs={[["FAQs", "/faqs"]]} eyebrow="Questions" title="Good questions, straight answers." lead="If yours isn't here, just ask me. A message is enough." cta="Ask a question" />
      <JsonLd data={faqSchema(faqs)} />
      <nav className="fq-nav wrap" aria-label="Question topics">{groups.map((g) => <a key={g} href={`#${id(g)}`}>{g}</a>)}</nav>
      {groups.map((g) => (
        <section key={g} id={id(g)} className="jn-sec jn-ask fq-group" aria-labelledby={`${id(g)}-h`}>
          <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
          <div className="wrap">
            <div className="jn-head"><h2 id={`${id(g)}-h`}>{g}</h2></div>
            <Ask items={faqs.filter((f) => f.group === g)} />
          </div>
        </section>
      ))}
      <FinalCta />
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
