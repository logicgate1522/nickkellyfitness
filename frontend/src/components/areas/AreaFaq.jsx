"use client";
import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import Icon from "../Icon";
import Ask from "../journey/Ask";
import Chapter from "../journey/Chapter";

// The questions section on every area page. Its heading and closing line are ONE shared block, "areas-faq"; the
// questions themselves belong to the page's own block: `entry` = { ...data, E } of "town-<slug>" / "region-<slug>" /
// "village-<slug>", whose `faqs` list is edited in place (the route builds its FAQPage JSON-LD from it).
const defaults = {
  chapter: "Common questions",
  title: "Quick ",
  titleEm: "answers.",
  sub: "The things people ask before they start.",
  askCta: "Still unsure? Talk it through on a free 15-minute call.",
  askLabel: CTA,
};

export default function AreaFaq({ entry }) {
  const { hidden, E, editButton } = useCms("areas-faq", defaults, { label: "Area pages: questions heading", shared: true });
  if (hidden) return null;
  const Q = entry.E;
  return (
    <section className="jn-sec jn-ask ar-faq" aria-labelledby="ar-faq-h">
      {editButton}
      <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
      <div className="wrap">
        <div className="jn-head"><h2 id="ar-faq-h"><E.Text path="title" /><em><E.Text path="titleEm" /></em></h2><p><E.Text path="sub" /></p></div>
        <Ask data={entry} path="faqs" item={(n) => <Q.Item path="faqs" index={n} />} add={<Q.Add path="faqs" label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="askLabel" />} />
      </div>
    </section>
  );
}
