"use client";
import { useCms } from "@/components/cms/useCms";
import Icon from "../Icon";
import Ask from "../journey/Ask";
import Chapter from "../journey/Chapter";
import { PRIVATE_FAQS, privateFaqsDefaults as defaults } from "@/lib/blocks/private";

// /private-personal-training: common questions (block "private-faqs"; the page's FAQPage JSON-LD reads the same block).
export default function PrivateQuestions() {
  const { data, hidden, E, editButton, editMode } = useCms(PRIVATE_FAQS, defaults, { label: "Private training page: common questions" });
  if (hidden) return null;
  return (
    <section className="jn-sec jn-ask" aria-labelledby="pt-faq-h">
      {editButton}
      <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
        <div className="jn-head"><h2 id="pt-faq-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
        <Ask data={{ ...data, E, editMode }} path="items" item={(n) => <E.Item path="items" index={n} />} add={<E.Add path="items" label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="askLabel" />} />
      </div>
    </section>
  );
}
