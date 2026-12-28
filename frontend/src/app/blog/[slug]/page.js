import SectionCta from "@/components/SectionCta";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { FinalCta, JsonLd } from "@/components/sections";
import Rail from "@/components/blog/Rail";
import CtaAside from "@/components/blog/CtaAside";
import { blogPhoto } from "@/lib/blogPhotos";
import { articles } from "@/lib/content";
import { longform } from "@/lib/longform";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

// Every article is built in advance. This route reads its address without a loading fallback on purpose:
// a fallback would answer a mistyped address with "200 OK" before it could say "404 Not Found".
import SectionStack from "@/components/motion/SectionStack";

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

  const long = longform[slug];
  const pool = ["/photos/coast-bands.jpg", "/photos/kit-garden.jpg", "/photos/client-mobility.jpg", "/photos/kit-coast.jpg", "/photos/partner-plank.jpg", "/photos/client-garden-floor.jpg", "/photos/client-overhead.jpg", "/photos/coast-press.jpg", "/photos/kit-garden.jpg", "/photos/client-window.jpg", "/photos/group-lunges.jpg", "/photos/client-bosu.jpg", "/photos/coast-rack.jpg", "/photos/client-pushup-home.jpg"];
  const off = [...slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) % pool.length;
  const pick = (k) => pool[(off + k) % pool.length];
  const parts = long
    ? long.chapters.map((c, i) => ({ ...c, img: c.img ?? pick(i * 3), pair: c.pair ?? [[pick(i * 3 + 1), null], [pick(i * 3 + 2), null]], id: anchor(c.h) }))
    : a.sections.map(([h, p], i) => ({ h, paras: [p], img: pool[i % pool.length], alt: "", id: anchor(h) }));
  const words = parts.reduce((n, c) => n + c.paras.join(" ").split(/\s+/).length, 0);

  return (
    <div className="kb">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, url: `${site.url}/blog/${slug}`, mainEntityOfPage: `${site.url}/blog/${slug}`, image: `${site.url}/images/nick-real.jpg`, datePublished: a.date, dateModified: a.date, articleSection: a.category, author: { "@type": "Person", name: "Nick Kelly", url: `${site.url}/about-nick` }, publisher: { "@id": `${site.url}/#business` } }} />
      <JsonLd data={breadcrumbSchema([["Blog", "/blog"], [a.title, `/blog/${slug}`]])} />

      <header className="kba-hero">
        <div className="kba-photo"><Image src={blogPhoto(slug)} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" /></div>
        <div className="wrap">
          <nav className="kb-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></nav>
          <p className="kba-meta"><b>{a.category}</b>{a.minutes} min read</p>
          <h1>{a.title}</h1>
          <p className="kb-lead">{a.description}</p>
          <div className="kb-actions">
            <a className="kb-btn" href={`#${parts[0].id}`}>Start reading <Icon name="arrow" size={18} /></a>
            <EnquireButton className="kb-ghost">Book a free consultation</EnquireButton>
          </div>
          <p className="kba-by"><Image src="/images/nick-real.jpg" alt="" width={44} height={44} />By Nick Kelly, YMCA Level 3 Personal Trainer{a.date && <> · Updated <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time></>}</p>
        </div>
      </header>

      <article className="kba-body">
        <div className="wrap kba-grid">
          <Rail items={parts.map(({ h, id }) => ({ h, id }))} />
          <div className="kba-text">
            {a.answer && <div className="kba-quick"><h2>The short answer</h2><p>{a.answer}</p></div>}
            {long && <p className="kbl-stand">{long.standfirst}</p>}
            <ul className="kbl-facts" aria-label="Article details">
              <li><b>{parts.length}</b><span>chapters</span></li>
              <li><b>{long ? Math.max(a.minutes, Math.round(words / 220)) : a.minutes}</b><span>minute read</span></li>
              <li><b>{words.toLocaleString("en-GB")}</b><span>words</span></li>
              <li><b>{a.category}</b><span>topic</span></li>
            </ul>
            {parts.map(({ h, id, paras, img, alt, caption, stand, quote, take, points, pair }, i) => (
              <section key={id} id={id} className="kba-part kbl-ch" data-flip={i % 2 ? "" : undefined}>
                <figure className="kbl-fig">
                  <Image src={img} alt={alt ?? h ?? ""} fill sizes="(max-width: 1100px) 100vw, 46rem" />
                  <span className="kbl-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {caption && <figcaption>{caption}</figcaption>}
                </figure>
                <h2>{h}</h2>
                {stand && <p className="kbl-lead">{stand}</p>}
                {paras.map((t, k) => (
                  <div key={k} className="kbl-pg">
                    <p className={k === 0 ? "kbl-first" : undefined}>{t}</p>
                    {quote && k === Math.floor(paras.length / 2) - 1 && <blockquote className="kbl-quote"><p>{quote}</p></blockquote>}
                    {points && k === 2 && (
                      <ul className="kbl-points">
                        {points.map(([lead, text], n) => <li key={lead}><i aria-hidden="true">{n + 1}</i><b>{lead}</b><span>{text}</span></li>)}
                      </ul>
                    )}
                    {pair && k === paras.length - 2 && (
                      <div className="kbl-pair">
                        {pair.map(([src, cap]) => <figure key={src}><Image src={src} alt="" fill sizes="(max-width: 700px) 50vw, 24rem" />{cap && <figcaption>{cap}</figcaption>}</figure>)}
                      </div>
                    )}
                  </div>
                ))}
                {take && <aside className="kbl-take"><b>Key takeaway</b><p>{take}</p></aside>}
                {i === 1 && (
                  <aside className="kba-cta">
                    <div>
                      <h3>Want this built around you?</h3>
                      <p>Book a free, no-obligation 15-minute conversation with I about your goals.</p>
                    </div>
                    <EnquireButton className="kb-btn" service={a.title}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
                  </aside>
                )}
                <SectionCta text={i === parts.length - 1 ? "Ready to put this into practice? Book a free consultation." : "Want help applying this? Book a free consultation with me."} />
              </section>
            ))}
            {long?.compare && (
              <section className="kbl-cmp" aria-labelledby="kbl-cmp-h">
                <h2 id="kbl-cmp-h">Gym membership or <em>coaching at home?</em></h2>
                <div className="kbl-table" role="table">
                  <div role="row" className="kbl-tr kbl-th"><span role="columnheader" /><span role="columnheader">Gym membership</span><span role="columnheader">At home with me</span></div>
                  {long.compare.map(([k, a1, b1]) => <div role="row" className="kbl-tr" key={k}><b role="rowheader">{k}</b><span role="cell">{a1}</span><span role="cell">{b1}</span></div>)}
                </div>
                <SectionCta text="Want to see which suits you? Book a free consultation." />
              </section>
            )}
            {long && (
              <section className="kbl-sum" aria-labelledby="kbl-sum-h">
                <h2 id="kbl-sum-h">The short <em>version.</em></h2>
                <ol>{parts.map((c) => <li key={c.id}><a href={`#${c.id}`}>{c.h}</a><span>{c.take}</span></li>)}</ol>
                <SectionCta text="Want this tailored to you? Book a free consultation." />
              </section>
            )}
            {long?.faq && (
              <section className="kbl-faq" aria-labelledby="kbl-faq-h">
                <h2 id="kbl-faq-h">Questions people <em>ask.</em></h2>
                {long.faq.map(([q, an]) => <details key={q}><summary>{q}</summary><p>{an}</p></details>)}
                <SectionCta text="Still have a question? Ask me on a free call." />
              </section>
            )}
            {a.sources && <p className="kba-sources">Sources: {a.sources.map(([name, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</p>}
            <p className="kba-note">General information, not medical advice. Check with your GP before starting if you have a health condition.</p>
            <div className="kba-author">
              <Image src="/images/nick-real.jpg" alt="Nick Kelly" width={88} height={88} />
              <p><strong>Nick Kelly</strong>I&apos;m a YMCA Level 3 personal trainer, coaching over-40s at home. 23 years&apos; coaching, 10 of them in Dubai. <Link href="/about-nick">More about me</Link></p>
            </div>
          </div>
          <CtaAside service={a.title} />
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
          <SectionCta text="Ready to get started? Book a free consultation." />
        </div>
      </section>
      <FinalCta />
      <SectionStack root=".kb" settle round flow />
    </div>
  );
}
