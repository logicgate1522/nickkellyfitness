import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { FinalCta, JsonLd, PageHero } from "@/components/sections";
import { articles } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.title, description: a.description, path: `/blog/${slug}` }) : {};
}

const anchor = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function Article({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== slug);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);

  return (
    <>
      <PageHero crumbs={[["Knowledge hub", "/blog"], [a.title, `/blog/${slug}`]]} eyebrow={`${a.category} · ${a.minutes} min read`} title={a.title} lead={a.description} video="jetty" cta="Get personal advice" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, url: `${site.url}/blog/${slug}`, mainEntityOfPage: `${site.url}/blog/${slug}`, image: `${site.url}/images/nick-real.jpg`, datePublished: a.date, dateModified: a.date, articleSection: a.category, author: { "@type": "Person", name: "Nick Kelly", url: `${site.url}/about-nick` }, publisher: { "@id": `${site.url}/#business` } }} />
      <JsonLd data={breadcrumbSchema([["Knowledge hub", "/blog"], [a.title, `/blog/${slug}`]])} />
      <article className="section">
        <div className="wrap narrow prose">
          <nav className="toc" aria-label="In this article">
            <p>In this article</p>
            {a.sections.map(([h]) => <a key={h} href={`#${anchor(h)}`}>{h}</a>)}
          </nav>
          {a.sections.map(([h, p], i) => (
            <section key={h}>
              <h2 id={anchor(h)}>{h}</h2>
              <p>{p}</p>
              {i === 1 && (
                <aside className="cta-inline">
                  <h3>Want this built around you?</h3>
                  <p>Book a free, no-obligation 15-minute conversation with Nick about your goals.</p>
                  <p className="actions"><EnquireButton className="x-btn x-btn-white" service={a.title}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton></p>
                </aside>
              )}
            </section>
          ))}
          <p className="notice" style={{ marginTop: "2rem" }}>General information, not medical advice. Check with your GP before starting if you have a health condition.</p>
          <div className="author">
            <Image src="/images/nick-real.jpg" alt="Nick Kelly" width={72} height={72} />
            <p><strong>Nick Kelly</strong><br />Private personal trainer for over-40s. 23 years&apos; coaching, 10 of them in Dubai. <Link className="text-link" href="/about-nick">About Nick</Link></p>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "3rem" }}>
          <h2 style={{ fontSize: "1.6rem", marginBottom: "1.25rem" }}>Read next</h2>
          <ul className="post-grid">
            {related.map((x) => (
              <li key={x.slug}><Link href={`/blog/${x.slug}`} className="post-card"><span className="x-pill x-pill-soft" style={{ alignSelf: "flex-start" }}>{x.category}</span><h3>{x.title}</h3><p>{x.description}</p><small>{x.minutes} min read <Icon name="arrow" size={14} /></small></Link></li>
            ))}
          </ul>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
