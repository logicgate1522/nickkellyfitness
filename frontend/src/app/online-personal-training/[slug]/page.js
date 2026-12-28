import SectionCta from "@/components/SectionCta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Path from "@/components/online/Path";
import { Device } from "@/components/online/Studio";
import { FinalCta, JsonLd } from "@/components/sections";
import { onlineServices } from "@/lib/content";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";


// Every page is built in advance, and a mistyped address must answer 404.
export const instant = false;

export function generateStaticParams() {
  return Object.keys(onlineServices).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = onlineServices[slug];
  return s ? pageMeta({ title: s.title, description: s.description, path: `/online-personal-training/${slug}` }) : {};
}

export default async function OnlineService({ params }) {
  const { slug } = await params;
  const s = onlineServices[slug];
  if (!s) notFound();
  const path = `/online-personal-training/${slug}`;

  return (
    <div className="on">
      <JsonLd data={breadcrumbSchema([["Online coaching", "/online-personal-training"], [s.name, path]])} />
      {!s.upcoming && <JsonLd data={serviceSchema(s.name, s.description, path, "Worldwide")} />}

      <section className="on-hero">
        <div className="wrap on-hero-grid">
          <div>
            <nav className="on-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/online-personal-training">Online coaching</Link> / <span aria-current="page">{s.name}</span></nav>
            {s.upcoming && <span className="status-pill">Coming soon · dates to be announced</span>}
            <p className="on-kicker">Online coaching</p>
            <h1>{s.h1.split(" ").map((w, i) => <span key={i} className="on-word" style={{ "--i": i }}>{w} </span>)}</h1>
            <p className="on-lead">{s.lead}</p>
            <div className="on-actions">
              <EnquireButton train={s.train} service={s.name}>{s.upcoming ? "Register my interest" : "Request a consultation"} <Icon name="arrow" /></EnquireButton>
            </div>
          </div>
          <div className="on-visual"><Device slug={slug} /></div>
        </div>
      </section>

      <section className="on-sec" aria-labelledby="on-inc-h">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker">{s.upcoming ? "What's planned" : "What's included"}</p><h2 id="on-inc-h">{s.name}</h2></div>
          <ul className="on-points">
            {s.points.map((p, i) => <li key={p} style={{ "--i": i }}><span><Icon name="check" size={24} /></span>{p}</li>)}
          </ul>
          <SectionCta text="Interested? Start with a free 15-minute call." train={s.train} service={s.name} />
        </div>
      </section>

      <section className="on-sec on-soft" aria-labelledby="on-how-h">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker">How it works</p><h2 id="on-how-h">Simple <em>from the start.</em></h2></div>
          <Path steps={s.how} />
          <SectionCta text="Simple from the start. Book your free call." train={s.train} service={s.name} />
        </div>
      </section>

      <section className="on-sec">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker">More online coaching</p><h2>Other ways to <em>train with me.</em></h2></div>
          <ul className="on-more">
            {[...Object.entries(onlineServices).filter(([k]) => k !== slug).map(([k, o]) => [`/online-personal-training/${k}`, o.name]), ["/private-personal-training", "In-person private training"]].map(([href, name]) => (
              <li key={href}><Link href={href}>{name} <Icon name="arrow" size={18} /></Link></li>
            ))}
          </ul>
          <SectionCta text="Not sure which suits you? Ask me, it's free." train={s.train} service={s.name} />
        </div>
      </section>
      <FinalCta title={s.upcoming ? "Be the first to hear." : "Ready when you are."} train={s.train} service={s.name} />
    </div>
  );
}
