"use client";

import Image from "next/image";
import Link from "next/link";

import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import { ARTICLE_TEXT as T, relatedTo } from "@/lib/blocks/articles";

/* "Read next" under a CMS blog post that is still a draft (components/cms/DraftPreview.jsx), in the live
   article's design: the same topic first, then the rest. Kit article shape (lib/blog.js postToArticle). */
export default function RelatedArticles({ article, articles = [] }) {
  const list = articles.some((x) => x.slug === article.slug) ? articles : [article, ...articles];
  const related = relatedTo(article.slug, list);
  if (!related.length) return null;
  return (
    <section className="kb-library kba-next" aria-labelledby="kba-next-h">
      <div className="wrap">
        <div className="kb-head"><p className="kb-kicker">{T.nextKicker}</p><h2 id="kba-next-h">{T.nextTitle} <em>{T.nextTitleEm}</em></h2></div>
        <ul className="kb-grid">
          {related.map((x, i) => (
            <li key={x.slug} style={{ "--i": i }}>
              <Link href={`/blog/${x.slug}`}>
                {x.image ? <span className="kb-img"><Image src={x.image} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" /></span> : null}
                <span className="kb-text">
                  <small>{x.category ? <b>{x.category}</b> : null}{x.read}</small>
                  <h3>{x.title}</h3>
                  <span className="kb-desc">{x.description}</span>
                  <em>{T.nextRead} <Icon name="arrow" size={16} /></em>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <SectionCta text={T.nextCta} label={T.cta} />
      </div>
    </section>
  );
}
