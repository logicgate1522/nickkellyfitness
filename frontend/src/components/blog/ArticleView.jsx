"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

import { useCms } from "@/components/cms/useCms";
import CtaAside from "@/components/blog/CtaAside";
import Rail from "@/components/blog/Rail";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import { anchor, articleBlock } from "@/lib/blocks/articles";
import { useSharedBlock } from "@/lib/sharedBlock";
import { useStable } from "@/lib/useStable";

/* One article (/blog/<slug>): ONE block, "article-<slug>". `defaults` come from articleCopy() in
   lib/blocks/articles.js (built on the server from the article and its long-form entry, R9), so a CMS post in
   the same shape renders the same way. Every word and picture is edited in place. `related` are the "Read next"
   cards ({ slug, card }): other articles, each shown from its own published block (display-only here). */
export default function ArticleView({ slug, defaults: given, related }) {
  const defaults = useStable(given);
  const { data, hidden, E, editButton, editMode } = useCms(articleBlock(slug), defaults, { label: `Article: ${defaults.title}`, hideable: false });
  const anchors = data.chapters.map((c) => anchor(c.h)).join("\n");
  const ids = useMemo(() => (anchors ? anchors.split("\n") : []), [anchors]);
  if (hidden) return null;
  const cta = <E.Text path="cta" />;
  const chapters = data.chapters;
  const last = chapters.length - 1;
  return (
    <>
      {editButton}
      <header className="kba-hero">
        <div className="kba-photo"><Image src={data.heroImage} alt={data.heroImageAlt} fill loading="eager" fetchPriority="high" sizes="100vw" /><E.Image path="heroImage" /></div>
        <div className="wrap">
          <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="crumbHome" /></Link> / <Link href="/blog"><E.Text path="crumbBlog" /></Link></nav>
          <p className="kba-meta"><b><E.Text path="category" /></b><E.Text path="readTime" /></p>
          <h1><E.Text path="title" /></h1>
          <p className="kb-lead"><E.Text path="lead" multiline /></p>
          <div className="kb-actions">
            <a className="kb-btn" href={`#${ids[0] || ""}`}><E.Text path="startLabel" /> <Icon name="arrow" size={18} /></a>
            <EnquireButton className="kb-ghost">{cta}</EnquireButton>
          </div>
          <p className="kba-by">
            <Image src={data.authorPhoto} alt="" width={44} height={44} /><E.Image path="authorPhoto" />
            {editMode ? (
              <span><E.Text path="byline" />{data.date ? <> · <E.Text path="updatedLabel" /> <time dateTime={data.dateIso}><E.Text path="date" /></time></> : null}</span>
            ) : (
              <>{data.byline}{data.date ? <> · {data.updatedLabel} <time dateTime={data.dateIso}>{data.date}</time></> : null}</>
            )}
          </p>
        </div>
      </header>

      <article className="kba-body">
        <div className="wrap kba-grid">
          <Rail ids={ids} heading={(i) => <E.Text path={`chapters.${i}.h`} />} title={<E.Text path="railTitle" />} ask={<E.Text path="railAsk" />} cta={cta} />
          <div className="kba-text">
            {data.answer ? <div className="kba-quick"><h2><E.Text path="answerTitle" /></h2><p><E.Text path="answer" multiline /></p></div> : null}
            {data.standfirst ? <p className="kbl-stand"><E.Text path="standfirst" multiline /></p> : null}
            <ul className="kbl-facts" aria-label="Article details">
              {data.facts.map((f, i) => <li key={i}><b><E.Text path={`facts.${i}.value`} /></b><span><E.Text path={`facts.${i}.label`} /></span><E.Item path="facts" index={i} /></li>)}
              <E.Add path="facts" label="Add detail" />
            </ul>
            {chapters.map((c, i) => {
              const base = `chapters.${i}`;
              const paras = c.paras || [];
              const points = c.points || [];
              const pair = c.pair || [];
              return (
                <section key={i} id={ids[i]} className="kba-part kbl-ch" data-flip={i % 2 ? "" : undefined}>
                  <figure className="kbl-fig">
                    {c.image ? <Image src={c.image} alt={c.imageAlt ?? c.h ?? ""} fill sizes="(max-width: 1100px) 100vw, 46rem" /> : null}
                    <E.Image path={`${base}.image`} />
                    <span className="kbl-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {c.caption || editMode ? <figcaption><E.Text path={`${base}.caption`} /></figcaption> : null}
                  </figure>
                  <h2><E.Text path={`${base}.h`} /></h2>
                  {c.stand ? <p className="kbl-lead"><E.Text path={`${base}.stand`} multiline /></p> : null}
                  {paras.map((t, k) => (
                    <div key={k} className="kbl-pg">
                      <p className={k === 0 ? "kbl-first" : undefined}><E.Text path={`${base}.paras.${k}`} multiline /></p>
                      {c.quote && k === Math.floor(paras.length / 2) - 1 ? <blockquote className="kbl-quote"><p><E.Text path={`${base}.quote`} multiline /></p></blockquote> : null}
                      {(points.length || editMode) && k === 2 ? (
                        <ul className="kbl-points">
                          {points.map((p, n) => <li key={n}><i aria-hidden="true">{n + 1}</i><b><E.Text path={`${base}.points.${n}.lead`} /></b><span><E.Text path={`${base}.points.${n}.text`} multiline /></span><E.Item path={`${base}.points`} index={n} /></li>)}
                          <E.Add path={`${base}.points`} label="Add point" />
                        </ul>
                      ) : null}
                      {pair.length && k === paras.length - 2 ? (
                        <div className="kbl-pair">
                          {pair.map((p, n) => (
                            <figure key={n}>
                              {p.image ? <Image src={p.image} alt={p.imageAlt || ""} fill sizes="(max-width: 700px) 50vw, 24rem" /> : null}
                              <E.Image path={`${base}.pair.${n}.image`} />
                              {p.caption || editMode ? <figcaption><E.Text path={`${base}.pair.${n}.caption`} /></figcaption> : null}
                              <E.Item path={`${base}.pair`} index={n} />
                            </figure>
                          ))}
                          <E.Add path={`${base}.pair`} label="Add picture" />
                        </div>
                      ) : null}
                      <E.Item path={`${base}.paras`} index={k} />
                    </div>
                  ))}
                  <E.Add path={`${base}.paras`} label="Add paragraph" />
                  {c.take ? <aside className="kbl-take"><b><E.Text path="takeLabel" /></b><p><E.Text path={`${base}.take`} multiline /></p></aside> : null}
                  {i === 1 ? (
                    <aside className="kba-cta">
                      <div>
                        <h3><E.Text path="asideTitle" /></h3>
                        <p><E.Text path="asideText" multiline /></p>
                      </div>
                      <EnquireButton className="kb-btn" service={data.title}>{cta} <Icon name="arrow" size={18} /></EnquireButton>
                    </aside>
                  ) : null}
                  <SectionCta text={<E.Text path={i === last ? "lastChapterCta" : "chapterCta"} />} label={cta} />
                  <E.Item path="chapters" index={i} />
                </section>
              );
            })}
            <E.Add path="chapters" label="Add chapter" />
            {data.compare.length ? (
              <section className="kbl-cmp" aria-labelledby="kbl-cmp-h">
                <h2 id="kbl-cmp-h"><E.Text path="compareTitle" /> <em><E.Text path="compareTitleEm" /></em></h2>
                <div className="kbl-table" role="table">
                  <div role="row" className="kbl-tr kbl-th"><span role="columnheader" /><span role="columnheader"><E.Text path="compareColA" /></span><span role="columnheader"><E.Text path="compareColB" /></span></div>
                  {data.compare.map((r, n) => <div role="row" className="kbl-tr" key={n}><E.Item path="compare" index={n} /><b role="rowheader"><E.Text path={`compare.${n}.label`} /></b><span role="cell"><E.Text path={`compare.${n}.gym`} /></span><span role="cell"><E.Text path={`compare.${n}.home`} /></span></div>)}
                  <E.Add path="compare" label="Add row" />
                </div>
                <SectionCta text={<E.Text path="compareCta" />} label={cta} />
              </section>
            ) : null}
            {data.summary ? (
              <section className="kbl-sum" aria-labelledby="kbl-sum-h">
                <h2 id="kbl-sum-h"><E.Text path="sumTitle" /> <em><E.Text path="sumTitleEm" /></em></h2>
                <ol>{chapters.map((c, i) => <li key={i}><a href={`#${ids[i]}`}><E.Text path={`chapters.${i}.h`} /></a><span><E.Text path={`chapters.${i}.take`} /></span></li>)}</ol>
                <SectionCta text={<E.Text path="sumCta" />} label={cta} />
              </section>
            ) : null}
            {data.faq.length ? (
              <section className="kbl-faq" aria-labelledby="kbl-faq-h">
                <h2 id="kbl-faq-h"><E.Text path="faqTitle" /> <em><E.Text path="faqTitleEm" /></em></h2>
                {data.faq.map((f, n) => <details key={n}><E.Item path="faq" index={n} /><summary><E.Text path={`faq.${n}.q`} /></summary><p><E.Text path={`faq.${n}.a`} multiline /></p></details>)}
                <E.Add path="faq" label="Add question" />
                <SectionCta text={<E.Text path="faqCta" />} label={cta} />
              </section>
            ) : null}
            {data.sources.length ? (
              <p className="kba-sources"><E.Text path="sourcesLabel" /> {data.sources.map((s, n) => <a key={n} href={s.href} target="_blank" rel="noopener noreferrer"><E.Item path="sources" index={n} /><E.Text path={`sources.${n}.name`} /><E.Link path={`sources.${n}.href`} /></a>)}<E.Add path="sources" label="Add source" /></p>
            ) : null}
            {data.coaching?.length ? (
              <p className="kba-sources kba-coaching"><E.Text path="coachingLabel" /> {data.coaching.map((c, n) => <Link key={n} href={c.href}><E.Item path="coaching" index={n} /><E.Text path={`coaching.${n}.label`} /><E.Link path={`coaching.${n}.href`} /></Link>)}<E.Add path="coaching" label="Add coaching link" /></p>
            ) : null}
            <p className="kba-note"><E.Text path="note" multiline /></p>
            <div className="kba-author">
              <Image src={data.authorImage} alt={data.authorImageAlt} width={88} height={88} /><E.Image path="authorImage" />
              <p><strong><E.Text path="authorName" /></strong><E.Text path="authorBio" multiline /> <Link href={data.authorHref}><E.Text path="authorLink" /><E.Link path="authorHref" /></Link></p>
            </div>
          </div>
          <CtaAside
            service={data.title}
            image={data.sideImage}
            imageAlt={data.sideImageAlt}
            tool={<E.Image path="sideImage" />}
            kicker={<E.Text path="sideKicker" />}
            title={<E.Text path="sideTitle" />}
            titleEm={<E.Text path="sideTitleEm" />}
            points={data.sidePoints.map((_, n) => <><E.Text path={`sidePoints.${n}`} /><E.Item path="sidePoints" index={n} /></>)}
            add={<E.Add path="sidePoints" label="Add point" />}
            cta={cta}
          />
        </div>
      </article>

      <section className="kb-library kba-next" aria-labelledby="kba-next-h">
        <div className="wrap">
          <div className="kb-head"><p className="kb-kicker"><E.Text path="nextKicker" /></p><h2 id="kba-next-h"><E.Text path="nextTitle" /> <em><E.Text path="nextTitleEm" /></em></h2></div>
          <ul className="kb-grid">
            {related.map((x, i) => <RelatedCard key={x.slug} item={x} i={i} readLabel={<E.Text path="nextRead" />} />)}
          </ul>
          <SectionCta text={<E.Text path="nextCta" />} label={cta} />
        </div>
      </section>
    </>
  );
}

// A "Read next" card: the other article's own published block (its page edits it), read display-only.
function RelatedCard({ item, i, readLabel }) {
  const defaults = useStable(item.card);
  const x = useSharedBlock(articleBlock(item.slug), defaults);
  return (
    <li style={{ "--i": i }}>
      <Link href={`/blog/${item.slug}`}>
        <span className="kb-img"><Image src={x.heroImage} alt={x.heroImageAlt || ""} fill sizes="(max-width: 640px) 100vw, 33vw" /></span>
        <span className="kb-text">
          <small><b>{x.category}</b>{x.readTime}</small>
          <h3>{x.title}</h3>
          <span className="kb-desc">{x.lead}</span>
          <em>{readLabel} <Icon name="arrow" size={16} /></em>
        </span>
      </Link>
    </li>
  );
}
