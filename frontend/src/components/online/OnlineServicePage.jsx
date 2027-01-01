"use client";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import { onlineCopy, onlineBlock, otherOnline } from "@/lib/blocks/online";
import { onlineServices } from "@/lib/content";
import { useStable } from "@/lib/useStable";
import Path from "./Path";
import { Device } from "./Studio";

// The hero words rise one by one (visitors); editors get the whole line as one editable field.
const Words = ({ text }) => String(text || "").split(" ").map((w, i) => <span key={i} className="on-word" style={{ "--i": i }}>{w} </span>);

/* One online entry (/online-personal-training/<slug>): ONE block, "online-<slug>", whose defaults are the
   entry's original copy (onlineCopy, lib/blocks/online.js). `facts` is the entry's own data (lib/content.js
   today, the collection entry's fields later); only its booking preset (train) and "upcoming" flag are read here. */
export default function OnlineServicePage({ slug, facts = onlineServices[slug], others }) {
  const defaults = useStable(onlineCopy(slug, facts, others || otherOnline(slug)));
  const { data, hidden, E, editButton, editMode } = useCms(onlineBlock(slug), defaults, { label: `Online coaching: ${facts?.name || slug}` });
  if (hidden) return null;
  const train = facts?.train;
  const service = facts?.name;
  const cta = <E.Text path="cta" />;
  return (
    <>
      {editButton}
      <section className="on-hero">
        <div className="wrap on-hero-grid">
          <div>
            <nav className="on-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="home" /></Link> / <Link href="/online-personal-training"><E.Text path="parent" /></Link> / <span aria-current="page"><E.Text path="name" /></span></nav>
            {data.status ? <span className="status-pill"><E.Text path="status" /></span> : null}
            <p className="on-kicker"><E.Text path="kicker" /></p>
            <h1>{editMode ? <E.Text path="title" /> : <Words text={data.title} />}</h1>
            <p className="on-lead"><E.Text path="lead" /></p>
            <div className="on-actions">
              <EnquireButton train={train} service={service}><E.Text path="heroCta" /> <Icon name="arrow" /></EnquireButton>
            </div>
          </div>
          <div className="on-visual"><Device slug={slug} /></div>
        </div>
      </section>

      <section className="on-sec" aria-labelledby="on-inc-h">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker"><E.Text path="includedKicker" /></p><h2 id="on-inc-h"><E.Text path="name" /></h2></div>
          <ul className="on-points">
            {data.points.map((p, i) => <li key={i} style={{ "--i": i }}><span><Icon name="check" size={24} /></span><E.Text path={`points.${i}`} /><E.Item path="points" index={i} /></li>)}
            <E.Add path="points" label="Add point" />
          </ul>
          <SectionCta text={<E.Text path="ctaInterested" />} label={cta} train={train} service={service} />
        </div>
      </section>

      <section className="on-sec on-soft" aria-labelledby="on-how-h">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker"><E.Text path="howKicker" /></p><h2 id="on-how-h"><E.Text path="howTitle" /> <em><E.Text path="howTitleEm" /></em></h2></div>
          <Path data={{ ...data, E }} path="how" item={(n) => <E.Item path="how" index={n} />} add={<E.Add path="how" label="Add step" />} />
          <SectionCta text={<E.Text path="ctaSimple" />} label={cta} train={train} service={service} />
        </div>
      </section>

      <section className="on-sec">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker"><E.Text path="moreKicker" /></p><h2><E.Text path="moreTitle" /> <em><E.Text path="moreTitleEm" /></em></h2></div>
          <ul className="on-more">
            {data.more.map((m, i) => (
              <li key={i}><E.Item path="more" index={i} /><Link href={m.href}><E.Text path={`more.${i}.name`} /><E.Link path={`more.${i}.href`} /> <Icon name="arrow" size={18} /></Link></li>
            ))}
            <E.Add path="more" label="Add link" />
          </ul>
          <SectionCta text={<E.Text path="ctaNotSure" />} label={cta} train={train} service={service} />
        </div>
      </section>
    </>
  );
}
