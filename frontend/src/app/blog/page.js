import Link from "next/link";
import HeroEffort from "@/components/blog/HeroEffort";
import HeroArticleCards from "@/components/blog/HeroArticleCards";
import "../blog-hero.css";
import Library from "@/components/blog/Library";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { FinalCta, JsonLd } from "@/components/sections";
import { blogPhoto } from "@/lib/blogPhotos";
import { articles } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Fitness After 40: Knowledge Hub",
  description: "Practical guidance on strength, mobility, healthy ageing and mindset for people over 40, from Nick Kelly Fitness.",
  path: "/blog",
});

const byDate = [...articles]
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  .map(({ slug, category, title, description, minutes, date }) => ({ slug, category, title, description, minutes, date, img: blogPhoto(slug) }));

export default function Blog() {
  return (
    <div className="kb">
      <JsonLd data={breadcrumbSchema([["Knowledge hub", "/blog"]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Knowledge Hub`, url: `${site.url}/blog`, blogPost: byDate.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${site.url}/blog/${a.slug}`, datePublished: a.date })) }} />

      <section className="kb-hero">
        <div className="wrap kb-two">
          <div>
            <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Knowledge hub</span></nav>
            <p className="kb-kicker"><span><i>Fitness knowledge hub</i></span></p>
            <h1>Read a little. <em>Learn a lot.</em></h1>
            <p className="kb-lead">Plain-English guides on strength, mobility, healthy ageing and mindset, each one a few minutes long.</p>
            <div className="kb-actions">
              <a className="kb-btn" href="#articles">Start reading <Icon name="arrow" size={18} /></a>
              <EnquireButton className="kb-ghost">Get personal advice <Icon name="arrow" size={18} /></EnquireButton>
            </div>
            <p className="kb-facts"><b>{byDate.length}</b> articles <i aria-hidden="true">•</i> <b>3–4</b> minutes each</p>
          </div>
          <HeroEffort />
          <HeroArticleCards items={byDate.slice(0, 3)} />
        </div>
      </section>

      <section className="kb-library" id="articles" aria-labelledby="kb-h">
        <div className="wrap">
          <div className="kb-head"><p className="kb-kicker">All articles</p><h2 id="kb-h">Pick what you <em>need today.</em></h2></div>
          <Library items={byDate} />
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
