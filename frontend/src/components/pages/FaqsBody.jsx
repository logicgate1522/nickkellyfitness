"use client";

import { useCms } from "@/components/cms/useCms";
import Icon from "@/components/Icon";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import { PageHero } from "@/components/sections";
import { FAQS_PAGE, faqsDefaults as defaults } from "@/lib/blocks/faqs";

const id = (g) => String(g).toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqsBody() {
  const { data, hidden, E, editButton, editMode } = useCms(FAQS_PAGE, defaults, { label: "FAQs page" });
  if (hidden) return null;
  const copy = { ...data, E, editMode };
  return (
    <>
      {editButton}
      <PageHero data={copy} video="talk" />
      <nav className="fq-nav wrap" aria-label="Question topics">
        {data.groups.map((g, i) => <a key={i} href={`#${id(g.name)}`}><E.Text path={`groups.${i}.name`} /></a>)}
      </nav>
      {data.groups.map((g, i) => (
        <section key={i} id={id(g.name)} className="jn-sec jn-ask fq-group" aria-labelledby={`${id(g.name)}-h`}>
          <E.Item path="groups" index={i} />
          <Chapter icon={<Icon name="chat" size={16} />}><E.Text path="chapter" /></Chapter>
          <div className="wrap">
            <div className="jn-head"><h2 id={`${id(g.name)}-h`}><E.Text path={`groups.${i}.name`} /></h2></div>
            <Ask data={copy} path={`groups.${i}.items`} item={(n) => <E.Item path={`groups.${i}.items`} index={n} />} add={<E.Add path={`groups.${i}.items`} label="Add question" />} ctaText={<E.Text path="askCta" />} ctaLabel={<E.Text path="askLabel" />} />
          </div>
        </section>
      ))}
      <E.Add path="groups" label="Add topic" />
    </>
  );
}
