import SectionCta from "@/components/SectionCta";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { Answer, Credentials } from "@/components/Trust";
import PhotoBand from "@/components/PhotoBand";
import Reveal from "@/components/Reveal";
import { FinalCta, JsonLd, PageHero, SectionHead, Steps } from "@/components/sections";
import { services } from "@/lib/content";
import { pageMeta, serviceSchema } from "@/lib/seo";

// Every page is built in advance, and a mistyped address must answer 404.
import SectionStack from "@/components/motion/SectionStack";

export const instant = false;

export function generateStaticParams() {
  return Object.keys(services).map((service) => ({ service }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  const s = services[service];
  return s ? pageMeta({ title: s.title, description: s.description, path: `/${service}` }) : {};
}

export default async function ServicePage({ params }) {
  const { service } = await params;
  const s = services[service];
  if (!s) notFound();
  const clips = ["bands", "jetty", "bandpull", "kettlebell"];
  const video = clips[Object.keys(services).indexOf(service) % clips.length];
  const related = Object.entries(services).filter(([k]) => k !== service).slice(0, 4);

  return (
    <div className="stk">
      <div className="stk-hero">
      <PageHero
        crumbs={[["Private training", "/private-personal-training"], [s.name, `/${service}`]]}
        eyebrow={s.eyebrow}
        title={s.h1}
        lead={s.lead}
        video={video}
        train="home"
        goal={s.goal}
        service={s.name}
      />
      <Credentials />
      </div>
      <JsonLd data={serviceSchema(s.name, s.description, `/${service}`)} />

      {s.answer && <Answer q={s.answer[0]}>{s.answer[1]}</Answer>}

      <section className="section">
        <div className="wrap">
          <div className="cards">
            {s.benefits.map(([title, text], i) => (
              <Reveal key={title} delay={i * 100}><div className="card"><h3>{title}</h3><p>{text}</p></div></Reveal>
            ))}
          </div>
          <PhotoBand />
          <SectionCta text={`Interested in ${s.name.toLowerCase()}? Start with a free call.`} service={s.name} />
        </div>
        <div className="wrap"><SectionCta text="Have questions? I reply personally." service={s.name} /></div>
      </section>

      <section className="section section-soft">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="How it works for you" title={`About ${s.name.toLowerCase()}`} />
            <Reveal className="prose">{s.body.map((p) => <p key={p}>{p}</p>)}</Reveal>
          </div>
          <div>
            <h2 className="eyebrow">Also worth a look</h2>
            <ul className="link-rows">
              {related.map(([slug, r]) => (
                <li key={slug}><Link href={`/${slug}`}><h3>{r.name}</h3><p>{r.lead}</p><Icon name="arrow" /></Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap"><SectionCta text="Have questions? I reply personally." service={s.name} /></div>
      </section>

      <Steps />
      <FinalCta train="home" service={s.name} />
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
