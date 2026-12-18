import Link from "next/link";
import Icon from "@/components/Icon";
import VideoLoop from "@/components/motion/VideoLoop";
import Reveal from "@/components/Reveal";
import { FinalCta, JsonLd, PageHero } from "@/components/sections";
import { articles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Fitness After 40: Knowledge Hub",
  description: "Practical guidance on strength, mobility, healthy ageing and mindset for people over 40, from Nick Kelly Fitness.",
  path: "/blog",
});

const byDate = [...articles].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
const categories = [...new Set(articles.map((a) => a.category))];

export default function Blog() {
  const [feature, ...rest] = byDate;
  return (
    <>
      <PageHero crumbs={[["Knowledge hub", "/blog"]]} eyebrow="Fitness knowledge hub" title="Sensible advice for fitness after 40." lead="Strength, mobility, healthy ageing and mindset, without the noise." video="bands" cta="Get personal advice" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Knowledge Hub`, url: `${site.url}/blog`, blogPost: byDate.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${site.url}/blog/${a.slug}`, datePublished: a.date })) }} />
      <section className="section">
        <div className="wrap">
          <Reveal className="cat-chips">{categories.map((c) => <span key={c}>{c}</span>)}</Reveal>
          <Reveal>
            <Link href={`/blog/${feature.slug}`} className="post-feature">
              <VideoLoop name="jetty" />
              <div>
                <span className="x-pill">Latest · {feature.category}</span>
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
                <span className="x-link x-link-light">Read the article <Icon name="arrow" size={16} /></span>
              </div>
            </Link>
          </Reveal>
          <ul className="post-grid" style={{ marginTop: "1.25rem" }}>
            {rest.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={(i % 3) * 80}>
                <Link href={`/blog/${a.slug}`} className="post-card">
                  <span className="x-pill x-pill-soft" style={{ alignSelf: "flex-start" }}>{a.category}</span>
                  <h3>{a.title}</h3>
                  <p>{a.description}</p>
                  <small>{a.minutes} min read <Icon name="arrow" size={14} /></small>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
