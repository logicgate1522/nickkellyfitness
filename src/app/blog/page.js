import Link from "next/link";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { FinalCta, PageHero } from "@/components/sections";
import { articles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Fitness After 40: Knowledge Hub",
  description: "Practical guidance on strength, mobility, healthy ageing and mindset for people over 40, from Nick Kelly Fitness.",
  path: "/blog",
});

export default function Blog() {
  return (
    <>
      <PageHero crumbs={[["Knowledge hub", "/blog"]]} eyebrow="Fitness knowledge hub" title="Sensible advice for fitness after 40." lead="Strength, mobility, healthy ageing and mindset, without the noise." cta="Get personal advice" />
      <section className="section">
        <div className="wrap narrow">
          <ul className="link-rows">
            {articles.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 60}>
                <Link href={`/blog/${a.slug}`}>
                  <h3>{a.title}</h3>
                  <p>{a.category} · {a.minutes} min read</p>
                  <Icon name="arrow" />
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
