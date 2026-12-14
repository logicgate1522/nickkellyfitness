import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/Enquiry";
import { FinalCta, JsonLd, PageHero } from "@/components/sections";
import { articles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.title, description: a.description, path: `/blog/${slug}` }) : {};
}

export default async function Article({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <>
      <PageHero crumbs={[["Knowledge hub", "/blog"], [a.title, `/blog/${slug}`]]} eyebrow={`${a.category} · ${a.minutes} min read`} title={a.title} lead={a.description} cta="Get personal advice" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, url: `${site.url}/blog/${slug}`, author: { "@type": "Person", name: "Nick Kelly" }, publisher: { "@id": `${site.url}/#business` } }} />
      <article className="section">
        <div className="wrap narrow prose">
          {a.sections.map(([h, p]) => (
            <section key={h}><h2>{h}</h2><p>{p}</p></section>
          ))}
          <p className="notice" style={{ marginTop: "2rem" }}>General information, not medical advice. Check with your GP before starting if you have a health condition.</p>
          <p className="actions"><EnquireButton service={a.title}>Receive personalised coaching advice</EnquireButton></p>
          <h2>Read next</h2>
          <ul className="numbered">
            {articles.filter((x) => x.slug !== slug).map((x) => <li key={x.slug}><Link href={`/blog/${x.slug}`}>{x.title}</Link></li>)}
          </ul>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
