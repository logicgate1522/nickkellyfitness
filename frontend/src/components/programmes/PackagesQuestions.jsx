"use client";
import { useCms } from "@/components/cms/useCms";
import Icon from "../Icon";
import Ask from "../journey/Ask";
import Chapter from "../journey/Chapter";
import { CTA } from "@/lib/cta";
import { faqs } from "@/lib/content";

// /packages: the questions asked before choosing a programme (block "packages-faqs"; lib/content.js is the seed).
const defaults = {
  chapter: "Common questions",
  title: "Quick",
  titleEm: "answers.",
  lead: "The things people ask before they start.",
  items: [faqs[0], faqs[7], faqs[4], faqs[8]].map(({ q, a }) => ({ q, a })),
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  askLabel: CTA,
};

export default function PackagesQuestions() {
  const { data, hidden, E, editButton, editMode } = useCms("packages-faqs", defaults, { label: "Programmes page: common questions" });
  if (hidden) return null;
  return (
    <section className="jn-sec jn-ask" aria-labelledby="pg-q-h">
      {editButton}
      <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
        <div className="jn-head"><h2 id="pg-q-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2><p><E.Text path="lead" /></p></div>
        <Ask data={{ ...data, E, editMode }} path="items" item={(n) => <E.Item path="items" index={n} />} add={<E.Add path="items" label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="askLabel" />} />
      </div>
    </section>
  );
}
