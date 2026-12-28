import SectionCta from "@/components/SectionCta";
import Link from "next/link";
import "../blog-hero.css";
import Library from "@/components/blog/Library";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { FinalCta, JsonLd } from "@/components/sections";
import { blogPhoto } from "@/lib/blogPhotos";
import { articles } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({
  title: "Blog: Fitness After 40 from a Home Personal Trainer",
  description: "Practical guidance on strength, mobility, healthy ageing and mindset for people over 40, from Nick Kelly, a home personal trainer in Axminster, East Devon, who comes to you.",
  path: "/blog",
});

const byDate = [...articles]
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  .map(({ slug, category, title, description, minutes, date }) => ({ slug, category, title, description, minutes, date, img: blogPhoto(slug) }));

export default function Blog() {
  return (
    <div className="kb">
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"]])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Knowledge Hub`, url: `${site.url}/blog`, blogPost: byDate.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${site.url}/blog/${a.slug}`, datePublished: a.date })) }} />

      <header className="kb-slim">
        <div className="wrap">
          <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Blog</span></nav>
          <h1>Blog</h1>
          <p>I write plain-English guides on strength, mobility, healthy ageing and mindset, each one a few minutes long.</p>
        </div>
      </header>

      <section className="kb-library" id="articles" aria-labelledby="kb-h">
        <div className="wrap">
          <div className="kb-head"><p className="kb-kicker">All articles</p><h2 id="kb-h">Pick what you <em>need today.</em></h2></div>
          <Library items={byDate} />
        </div>
        <div className="wrap"><SectionCta text="Want advice for your own situation? Book a free consultation." /></div>
      </section>

      <FinalCta />
      <SectionStack root=".kb" settle round flow smallOnly />
    </div>
  );
}
