import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { FinalCta, JsonLd } from "@/components/sections";
import Rail from "@/components/blog/Rail";
import { blogPhoto } from "@/lib/blogPhotos";
import { articles } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

// Every article is built in advance. This route reads its address without a loading fallback on purpose:
// a fallback would answer a mistyped address with "200 OK" before it could say "404 Not Found".
export const instant = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMeta({ title: a.seoTitle ?? a.title, description: a.description, path: `/blog/${slug}` }) : {};
}

const anchor = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function Article({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const others = articles.filter((x) => x.slug !== slug);
  const related = [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, 3);

  const parts = a.sections.map(([h, p]) => ({ h, p, id: anchor(h) }));

  return (
    <div className="kb">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, url: `${site.url}/blog/${slug}`, mainEntityOfPage: `${site.url}/blog/${slug}`, image: `${site.url}/images/nick-real.jpg`, datePublished: a.date, dateModified: a.date, articleSection: a.category, author: { "@type": "Person", name: "Nick Kelly", url: `${site.url}/about-nick` }, publisher: { "@id": `${site.url}/#business` } }} />
      <JsonLd data={breadcrumbSchema([["Knowledge hub", "/blog"], [a.title, `/blog/${slug}`]])} />

      <header className="kba-hero">
        <div className="kba-photo"><Image src={blogPhoto(slug)} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" /></div>
        <div className="wrap">
          <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Knowledge hub</Link></nav>
          <p className="kba-meta"><b>{a.category}</b>{a.minutes} min read</p>
          <h1>{a.title}</h1>
          <p className="kb-lead">{a.description}</p>
          <div className="kb-actions">
            <a className="kb-btn" href={`#${parts[0].id}`}>Start reading <Icon name="arrow" size={18} /></a>
            <EnquireButton className="kb-ghost">Get personal advice</EnquireButton>
          </div>
          <p className="kba-by"><Image src="/images/nick-real.jpg" alt="" width={44} height={44} />By Nick Kelly, YMCA Level 3 Personal Trainer{a.date && <> · Updated <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></>}</p>
        </div>
      </header>

      <article className="kba-body">
        <div className="wrap kba-grid">
          <Rail items={parts.map(({ h, id }) => ({ h, id }))} />
          <div className="kba-text">
            {a.answer && <div className="kba-quick"><h2>The short answer</h2><p>{a.answer}</p></div>}
            {parts.map(({ h, p, id }, i) => (
              <section key={id} id={id} className="kba-part">
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h2>{h}</h2>
                <p>{p}</p>
                {i === 1 && (
                  <aside className="kba-cta">
                    <div>
                      <h3>Want this built around you?</h3>
                      <p>Book a free, no-obligation 15-minute conversation with Nick about your goals.</p>
                    </div>
                    <EnquireButton className="kb-btn" service={a.title}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
                  </aside>
                )}
              </section>
            ))}
            {a.sources && <p className="kba-sources">Sources: {a.sources.map(([name, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</p>}
            <p className="kba-note">General information, not medical advice. Check with your GP before starting if you have a health condition.</p>
            <div className="kba-author">
              <Image src="/images/nick-real.jpg" alt="Nick Kelly" width={88} height={88} />
              <p><strong>Nick Kelly</strong>YMCA Level 3 Personal Trainer, coaching over-40s. 23 years&apos; coaching, 10 of them in Dubai. <Link href="/about-nick">About Nick</Link></p>
            </div>
          </div>
        </div>
      </article>

      <section className="kb-library kba-next" aria-labelledby="kba-next-h">
        <div className="wrap">
          <div className="kb-head"><p className="kb-kicker">Keep going</p><h2 id="kba-next-h">Read <em>next.</em></h2></div>
          <ul className="kb-grid">
            {related.map((x, i) => (
              <li key={x.slug} style={{ "--i": i }}>
                <Link href={`/blog/${x.slug}`}>
                  <span className="kb-img"><Image src={blogPhoto(x.slug)} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" /></span>
                  <span className="kb-text">
                    <small><b>{x.category}</b>{x.minutes} min read</small>
                    <h3>{x.title}</h3>
                    <span className="kb-desc">{x.description}</span>
                    <em>Read the article <Icon name="arrow" size={16} /></em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </div>
  );
}
