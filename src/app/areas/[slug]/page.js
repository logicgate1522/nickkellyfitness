import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import ArFx from "@/components/areas/ArFx";
import Axminster from "@/components/areas/Axminster";
import Honiton from "@/components/areas/Honiton";
import LymeRegis from "@/components/areas/LymeRegis";
import Sidmouth from "@/components/areas/Sidmouth";
import Village from "@/components/areas/Village";
import ServiceMap from "@/components/ServiceMap";
import SectionStack from "@/components/motion/SectionStack";
import Wizard from "@/components/Wizard";
import { FaqList, FinalCta, JsonLd, PageHero, SectionHead } from "@/components/sections";
import { hubFor, neighbourTowns, places, regions, towns, villagesNear, areaPath } from "@/lib/areas";
import { services } from "@/lib/content";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";

// Towns with a page of their own design; the rest share the template below.
const designed = { axminster: Axminster, honiton: Honiton, sidmouth: Sidmouth, "lyme-regis": LymeRegis };

export function generateStaticParams() {
  return [...Object.keys(towns), ...Object.keys(regions), ...places.filter((p) => !towns[p.slug]).map((p) => p.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = areaPath(slug);
  if (towns[slug]) {
    const { name } = towns[slug];
    return pageMeta({
      title: `Personal Trainer in ${name}`,
      description: `Private personal training in ${name} for over-40s, at your home with all equipment supplied. 23 years' experience. Free consultation.`,
      path,
    });
  }
  const vp = places.find((p) => p.slug === slug);
  if (vp && !regions[slug]) {
    return pageMeta({
      title: `Personal Trainer in ${vp.name}`,
      description: `Private personal training in ${vp.name} for over-40s, at your home with all equipment supplied. Covered from ${hubFor(vp).name}. 23 years' experience. Free consultation.`,
      path,
    });
  }
  const r = regions[slug];
  return r ? pageMeta({ title: `Personal Trainer in ${r.name}`, description: r.intro.slice(0, 158), path }) : {};
}

export default async function AreaPage({ params }) {
  const { slug } = await params;
  if (towns[slug]) return <Town slug={slug} />;
  if (regions[slug]) return <Region slug={slug} />;
  const vp = places.find((p) => p.slug === slug);
  if (vp) return <VillagePage place={vp} />;
  notFound();
}

function VillagePage({ place }) {
  const { name, slug } = place;
  const hub = hubFor(place);
  const path = areaPath(slug);
  const region = regions[place.region];
  const faqs = [
    { q: `Is there a personal trainer who comes to ${name}?`, a: `Yes. Nick Kelly is a mobile personal trainer with 23 years' coaching experience, including 10 in Dubai. He covers ${name} from ${hub.name} and brings all the equipment to your home.` },
    { q: `Do I need a gym or equipment at home in ${name}?`, a: "No. Everything needed for the session comes with Nick. You just need a little clear space, indoors or in the garden." },
    { q: "How long is a session and what does it cost?", a: "Sessions are focused 45-minute one-to-one visits, with partner and small-group options. Prices are on the packages page, and the first conversation is free." },
    { q: "What if the travel or times don't work?", a: "The same coaching is available online, or as a mix of the two where practical. Just ask." },
  ];
  const crumbs = [["Areas", "/areas"], ...(region ? [[region.name, areaPath(place.region)]] : []), [hub.name, areaPath(hub.slug)], [name, path]];
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Personal training in ${name}`, `Private personal training at home in ${name}, covered from ${hub.name}.`, path, name)} />
      <JsonLd data={faqSchema(faqs)} />
      <Village place={place} faqs={faqs} crumbs={crumbs} />
      <SectionStack key={slug} root=".ar" settle />
    </ArFx>
  );
}

function Town({ slug }) {
  const town = towns[slug];
  const { name } = town;
  const place = places.find((p) => p.slug === slug);
  const region = regions[place.region];
  const villages = villagesNear(slug);
  const neighbours = neighbourTowns(slug);
  const path = areaPath(slug);
  const faqs = [
    { q: `Who is a personal trainer near ${name}?`, a: `Nick Kelly is a mobile personal trainer based in Axminster with 23 years' coaching experience, including 10 in Dubai. He brings all equipment to homes in ${name} and nearby, for one-to-one, partner and small group sessions. A free 15-minute call is the first step.` },
    { q: `Do you offer personal training at home in ${name}?`, a: `Yes. I travel from Axminster and bring the equipment. ${town.local}` },
    { q: `Do I need a gym or equipment in ${name}?`, a: "No. Everything needed for the session comes with me. You just need a little clear space." },
    { q: "What if the times or travel don't work?", a: "The same coaching is available online, or as a mix of the two where practical." },
  ];
  const crumbs = [["Areas", "/areas"], ...(region ? [[region.name, areaPath(place.region)]] : []), [name, path]];

  const Designed = designed[slug];
  if (Designed) {
    return (
      <ArFx>
        <JsonLd data={breadcrumbSchema(crumbs)} />
        <JsonLd data={serviceSchema(`Personal training in ${name}`, town.angle, path, name)} />
        <JsonLd data={faqSchema(faqs)} />
        <Designed town={town} place={place} villages={villages} neighbours={neighbours} faqs={faqs} crumbs={crumbs} />
        <SectionStack key={slug} root=".ar" smallOnly />
      </ArFx>
    );
  }

  return (
    <>
      <PageHero
        video="jetty"
        crumbs={crumbs}
        eyebrow={`Private coaching in ${name}`}
        title={`Your personal trainer in ${name}.`}
        lead="Experienced, personalised fitness coaching for the over-40s, delivered in the privacy of your own home."
        train="home"
        town={name}
        service={`Personal training in ${name}`}
        cta="Arrange a free consultation"
      />
      <JsonLd data={serviceSchema(`Personal training in ${name}`, town.angle, path, name)} />

      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <SectionHead eyebrow={region?.name ?? "Devon"} title={`Training in and around ${name}`} />
            <Reveal className="prose">
              <p>{town.angle}</p>
              <p>{town.local}</p>
              <p>{town.goal}</p>
            </Reveal>
            <ul className="checks">
              <li><Icon name="check" /> 23 years&apos; coaching, including 10 in Dubai</li>
              <li><Icon name="check" /> All equipment supplied</li>
              <li><Icon name="check" /> Focused 45-minute private sessions</li>
              <li><Icon name="check" /> One-to-one, partner or small group</li>
            </ul>
            {villages.length > 0 && (
              <>
                <h3 style={{ marginTop: "2rem" }}>Also serving nearby</h3>
                <p>{villages.map((v) => v.name).join(", ")}.</p>
              </>
            )}
          </div>
          <div className="wizard-card" id="enquire">
            <Wizard train="home" town={name} service={`Personal training in ${name}`} />
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="wrap split split-map">
          <Reveal><ServiceMap active={slug} /></Reveal>
          <div>
            <h2 className="eyebrow">Coaching options</h2>
            <ul className="town-links">
              {Object.entries(services).map(([k, s]) => <li key={k}><Link href={`/${k}`}>{s.name}</Link></li>)}
              <li><Link href="/online-personal-training">Online coaching</Link></li>
            </ul>
            <h2 className="eyebrow" style={{ marginTop: "2rem" }}>Nearby towns</h2>
            <ul className="town-links">
              {neighbours.map((n) => <li key={n.slug}><Link href={areaPath(n.slug)}>Personal trainer {n.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <SectionHead eyebrow="Local questions" title={`Training in ${name}`} center />
          <FaqList items={faqs} />
        </div>
      </section>
      <JsonLd data={faqSchema(faqs)} />
      <FinalCta train="home" town={name} />
    </>
  );
}

function Region({ slug }) {
  const region = regions[slug];
  const inRegion = places.filter((p) => p.region === slug);

  return (
    <>
      <PageHero
        video="jetty"
        crumbs={[["Areas", "/areas"], [region.name, areaPath(slug)]]}
        eyebrow="Private personal training"
        title={`Personal trainer in ${region.name}.`}
        lead={region.intro}
        train="home"
        service={`Personal training in ${region.name}`}
        cta="Request local training"
      />
      <JsonLd data={serviceSchema(`Personal training in ${region.name}`, region.intro, areaPath(slug), region.name)} />
      <section className="section">
        <div className="wrap split split-map">
          <Reveal><ServiceMap /></Reveal>
          <Reveal className="prose"><h2>Coaching across {region.name}</h2><p>{region.detail}</p></Reveal>
        </div>
      </section>
      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="Towns" title="Choose your nearest town." />
          <ul className="link-rows">
            {inRegion.filter((p) => towns[p.slug]).map((p) => (
              <li key={p.slug}><Link href={areaPath(p.slug)}><h3>{p.name}</h3><p>{towns[p.slug].angle}</p><Icon name="arrow" /></Link></li>
            ))}
          </ul>
          <h3 style={{ marginTop: "2.5rem" }}>Villages and communities covered</h3>
          <p>{inRegion.filter((p) => !towns[p.slug]).map((p) => p.name).join(", ")}.</p>
        </div>
      </section>
      <FinalCta train="home" />
    </>
  );
}
