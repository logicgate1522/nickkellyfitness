import { notFound } from "next/navigation";
import CmsSection from "@/components/cms/CmsSection";
import ArticleView from "@/components/blog/ArticleView";
import { FinalCta, JsonLd } from "@/components/sections";
import { mergeDefaults } from "@/lib/api";
import { articleBlock, articleCard, articleCopy, relatedTo } from "@/lib/blocks/articles";
import { getContent } from "@/lib/cms";
import ArticleHero from "@/components/blog/ArticleHero";
import RelatedArticles from "@/components/blog/RelatedArticles";
import DynamicPageAdmin from "@/components/dynamic/DynamicPageAdmin";
import DynamicPageRenderer from "@/components/dynamic/DynamicPageRenderer";
import { postToArticle as kitArticle } from "@/lib/blog";
import { getBlogPost, getBlogSections } from "@/lib/cms";
import { getArticles } from "@/lib/siteIndex";
import { longform } from "@/lib/longform";
import { breadcrumbSchema, pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { stripHidden } from "@/lib/visibility";

// Articles are the CMS collection "articles" (BlogPost rows; lib/content.js is the seed while the CMS has none).
// Existing ones are built in advance; one published later renders on its first visit. Legacy posts keep this
// site's long-form design (block article-<slug>); posts written in the CMS ("＋ New article", body_mode
// "dynamic") render their sections through the kit (§5.5). A draft is a 404 (admins preview it there).
export const dynamicParams = true;
import SectionStack from "@/components/motion/SectionStack";


export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = (await getArticles()).find((x) => x.slug === slug);
  return a ? pageMetadata(`/blog/${slug}`, pageMeta({ title: a.seoTitle ?? a.title, description: a.description, path: `/blog/${slug}` })) : {};
}

export default async function Article({ params }) {
  const { slug } = await params;
  const articles = await getArticles();
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  if (a.bodyMode === "dynamic") return <DynamicArticle slug={slug} articles={articles} />;
  const block = articleBlock(slug);
  const defaults = articleCopy(a, longform[slug]);
  // the structured data says what the page says: the published block's headline and summary
  const content = stripHidden(mergeDefaults(defaults, await getContent(block)));
  // "Read next": the other articles' own blocks, read display-only
  const related = relatedTo(slug, articles).map((x) => ({ slug: x.slug, card: articleCard(x) }));

  return (
    <CmsSection names={[block, ...related.map((x) => articleBlock(x.slug)), "final-cta"]}>
      <div className="kb">
        <PageSeo path={`/blog/${slug}`} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: content.title, description: content.lead, url: `${site.url}/blog/${slug}`, mainEntityOfPage: `${site.url}/blog/${slug}`, image: `${site.url}/images/nick-real.jpg`, datePublished: a.date, dateModified: a.date, articleSection: content.category, author: { "@type": "Person", name: "Nick Kelly", url: `${site.url}/about-nick` }, publisher: { "@id": `${site.url}/#business` } }} />
        <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [content.title, `/blog/${slug}`]])} />
        <ArticleView slug={slug} defaults={defaults} related={related} />
        <FinalCta />
        <SectionStack root=".kb" settle round flow />
      </div>
    </CmsSection>
  );
}

// An article written in the CMS: the site's article hero, its sections (inline-editable for admins), related reading.
async function DynamicArticle({ slug, articles }) {
  const [post, sections] = await Promise.all([getBlogPost(slug), getBlogSections(slug)]);
  if (!post) notFound();
  const article = kitArticle(post);
  const others = articles.map((x) => kitArticle({ slug: x.slug, title: x.title, excerpt: x.description, content: { category: x.category, coverImage: x.image, readTime: `${x.minutes} min read` } }));
  return (
    <CmsSection names={["final-cta"]}>
      <div className="kb">
        <PageSeo path={`/blog/${slug}`} />
        <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [post.title, `/blog/${slug}`]])} />
        <ArticleHero article={article} />
        <DynamicPageAdmin kind="blog" hostKey={slug}><DynamicPageRenderer sections={sections} /></DynamicPageAdmin>
        <RelatedArticles article={article} articles={others} />
        <FinalCta />
        <SectionStack root=".kb" settle round flow />
      </div>
    </CmsSection>
  );
}
