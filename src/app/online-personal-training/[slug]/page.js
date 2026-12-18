import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { FinalCta, JsonLd, PageHero, SectionHead } from "@/components/sections";
import { onlineServices } from "@/lib/content";
import { pageMeta, serviceSchema } from "@/lib/seo";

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
    <>
      <PageHero
        video="talk"
        crumbs={[["Online coaching", "/online-personal-training"], [s.name, path]]}
        eyebrow="Online coaching"
        title={s.h1}
        lead={s.lead}
        image="/images/nick-kelly.jpg"
        alt="Nick Kelly"
        train={s.train}
        service={s.name}
        wa={s.wa}
        status={s.upcoming ? "Coming soon · dates to be announced" : undefined}
        cta={s.upcoming ? "Register my interest" : "Request a consultation"}
      />
      {!s.upcoming && <JsonLd data={serviceSchema(s.name, s.description, path, "Worldwide")} />}

      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow={s.upcoming ? "What's planned" : "What's included"} title={s.name} />
            <ul className="checks">
              {s.points.map((p) => <Reveal as="li" key={p}><Icon name="check" /> {p}</Reveal>)}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="How it works" title="Simple from the start." />
            <ol className="numbered">
              {s.how.map((p) => <Reveal as="li" key={p}>{p}</Reveal>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="More online coaching" title="Other ways to train with me." />
          <ul className="town-links">
            {Object.entries(onlineServices).filter(([k]) => k !== slug).map(([k, o]) => (
              <li key={k}><Link href={`/online-personal-training/${k}`}>{o.name}</Link></li>
            ))}
            <li><Link href="/private-personal-training">In-person private training</Link></li>
          </ul>
        </div>
      </section>
      <FinalCta title={s.upcoming ? "Be the first to hear." : "Ready when you are."} train={s.train} service={s.name} wa={s.wa} />
    </>
  );
}
