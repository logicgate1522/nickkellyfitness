"use client";

import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import SectionCta from "@/components/SectionCta";
import Library from "@/components/blog/Library";
import { CTA } from "@/lib/cta";

/* /blog: the page's own words (block "blog-index"). The cards are the articles themselves (`items`, from the
   server page): each card shows, and edits in place, its article's own block ("article-<slug>"). */
const defaults = {
  crumbHome: "Home",
  crumbCurrent: "Blog",
  title: "Blog",
  lead: "I write plain-English guides on strength, mobility, healthy ageing and mindset, each one a few minutes long.",
  kicker: "All articles",
  heading: "Pick what you",
  headingEm: "need today.",
  allLabel: "All",
  readLabel: "Read article",
  ctaText: "Want advice for your own situation? Book a free consultation.",
  cta: CTA,
};

export default function BlogIndex({ items }) {
  const { data, hidden, E, editButton, editMode } = useCms("blog-index", defaults, { label: "Blog page" });
  if (hidden) return null;
  return (
    <>
      {editButton}
      <header className="kb-slim">
        <div className="wrap">
          <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/"><E.Text path="crumbHome" /></Link> / <span aria-current="page"><E.Text path="crumbCurrent" /></span></nav>
          <h1><E.Text path="title" /></h1>
          <p><E.Text path="lead" multiline /></p>
        </div>
      </header>

      <section className="kb-library" id="articles" aria-labelledby="kb-h">
        <div className="wrap">
          <div className="kb-head"><p className="kb-kicker"><E.Text path="kicker" /></p><h2 id="kb-h"><E.Text path="heading" /> <em><E.Text path="headingEm" /></em></h2></div>
          <Library items={items} data={{ ...data, E, editMode }} />
        </div>
        <div className="wrap"><SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} /></div>
      </section>
    </>
  );
}
