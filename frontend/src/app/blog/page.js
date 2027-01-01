import "../blog-hero.css";
import CmsSection from "@/components/cms/CmsSection";
import BlogIndex from "@/components/blog/BlogIndex";
import { FinalCta, JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { articleBlock, articleCard } from "@/lib/blocks/articles";
import { getContents } from "@/lib/cms";
import { getArticles } from "@/lib/siteIndex";
import { breadcrumbSchema, pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({
  title: "Blog: Fitness After 40 from a Home Personal Trainer",
  description: "Practical guidance on strength, mobility, healthy ageing and mindset for people over 40, from Nick Kelly, a home personal trainer in Axminster, East Devon.",
  path: "/blog",
});
export const generateMetadata = () => pageMetadata("/blog", fallbackMeta);

// The cards: every article, newest first. Each card is its article's own block (title, summary, topic, reading
// time, picture), so the library always says what the articles say.
// The articles are the CMS collection "articles" (lib/siteIndex.js): a new post appears here once published.
export default async function Blog() {
  const byDate = [...(await getArticles())].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const cardBlocks = byDate.map((a) => articleBlock(a.slug));
  const published = await getContents(cardBlocks);
  const items = byDate.map((a) => {
    const card = articleCard(a);
    const shown = mergeDefaults(card, published?.[articleBlock(a.slug)] || undefined);
    return { slug: a.slug, date: a.date, category: shown.category, title: shown.title, card };
  });
  return (
    <CmsSection names={["blog-index", ...cardBlocks, "final-cta"]}>
      <div className="kb">
        <PageSeo path="/blog" />
        <JsonLd data={breadcrumbSchema([["Blog", "/blog"]])} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: `${site.name} Knowledge Hub`, url: `${site.url}/blog`, blogPost: items.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${site.url}/blog/${a.slug}`, datePublished: a.date })) }} />
        <BlogIndex items={items} />
        <FinalCta />
        <SectionStack root=".kb" settle round flow smallOnly />
      </div>
    </CmsSection>
  );
}
