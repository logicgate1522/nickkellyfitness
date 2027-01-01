"use client";

import Image from "next/image";
import Link from "next/link";

import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { ARTICLE_TEXT as T } from "@/lib/blocks/articles";

/* The article hero for a CMS blog post that is still a draft (components/cms/DraftPreview.jsx): the live
   article's design, from the kit's article shape (lib/blog.js postToArticle). */
export default function ArticleHero({ article }) {
  const first = article.body?.[0]?.id;
  return (
    <header className="kba-hero">
      {article.image ? <div className="kba-photo"><Image src={article.image} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" /></div> : null}
      <div className="wrap">
        <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/">{T.crumbHome}</Link> / <Link href="/blog">{T.crumbBlog}</Link></nav>
        <p className="kba-meta">{article.category ? <b>{article.category}</b> : null}{article.read}</p>
        <h1>{article.title}</h1>
        {article.description ? <p className="kb-lead">{article.description}</p> : null}
        <div className="kb-actions">
          {first ? <a className="kb-btn" href={`#${first}`}>{T.startLabel} <Icon name="arrow" size={18} /></a> : null}
          <EnquireButton className="kb-ghost">{T.cta}</EnquireButton>
        </div>
        <p className="kba-by"><Image src="/images/nick-real.jpg" alt="" width={44} height={44} />{T.byline}{article.date ? <> · {T.updatedLabel} <time>{article.date}</time></> : null}</p>
      </div>
    </header>
  );
}
