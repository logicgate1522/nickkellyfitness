"use client";
import { useCms } from "@/components/cms/useCms";
import Icon from "@/components/Icon";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import { ONLINE_FAQS, onlineFaqsDefaults as defaults } from "@/lib/blocks/online";

// /online-personal-training, "Common questions" (block "online-faqs"; the route builds the FAQPage JSON-LD from
// the same published block).
export default function OnlineFaqs() {
  const { data, hidden, E, editButton, editMode } = useCms(ONLINE_FAQS, defaults, { label: "Online coaching: questions" });
  if (hidden) return null;
  return (
    <section className="jn-sec jn-ask" aria-labelledby="on-faq-h">
      {editButton}
      <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
        <div className="jn-head"><h2 id="on-faq-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="text" /></p></div>
        <Ask data={{ ...data, E, editMode }} path="items" item={(n) => <E.Item path="items" index={n} />} add={<E.Add path="items" label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="askLabel" />} />
      </div>
    </section>
  );
}
