import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import ArFx from "@/components/areas/ArFx";
import RegionPage from "@/components/areas/RegionPage";
import TownPage from "@/components/areas/TownPage";
import Village from "@/components/areas/Village";
import ServiceMap from "@/components/ServiceMap";
import SectionStack from "@/components/motion/SectionStack";
import Wizard from "@/components/Wizard";
import { FaqList, FinalCta, JsonLd, PageHero, SectionHead } from "@/components/sections";
import { hubFor, neighbourTowns, places, regions, towns, villagesNear, areaPath } from "@/lib/areas";
import { services } from "@/lib/content";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";

// Every area page is pre-built, so it is allowed to block on its params like the other dynamic pages.
export const instant = false;

export function generateStaticParams() {
  return [...Object.keys(towns), ...Object.keys(regions), ...places.filter((p) => !towns[p.slug]).map((p) => p.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = areaPath(slug);
  if (towns[slug]) {
    const { name, angle, local } = towns[slug];
    // Each town gets its own description, built from its own local copy, so no two pages read the same in search results.
    const full = `Home personal trainer in ${name}. ${angle} ${local}`.replace(/\s+/g, " ");
    const cut = full.length <= 158 ? full : `${full.slice(0, 157).replace(/\s+\S*$/, "")}…`;
    return pageMeta({
      title: `Home Personal Trainer in ${name}`,
      description: cut,
      path,
    });
  }
  const vp = places.find((p) => p.slug === slug);
  if (vp && !regions[slug]) {
    return pageMeta({
      title: `Home Personal Trainer in ${vp.name}`,
      description: `Home personal training in ${vp.name} for over-40s, at your home with all equipment supplied. Covered from ${hubFor(vp).name}. 23 years' experience. Free consultation.`,
      path,
    });
  }
  const r = regions[slug];
  return r ? pageMeta({ title: `Home Personal Trainer in ${r.name}`, description: r.intro.slice(0, 158), path }) : {};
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
    { q: `Is there a home personal trainer who comes to ${name}?`, a: `Yes. I am a mobile personal trainer with 23 years' coaching experience, including 10 in Dubai. I cover ${name} from ${hub.name} and bring all the equipment to your home.` },
    { q: `Do I need a gym or equipment at home in ${name}?`, a: "No. Everything needed for the session comes with me. You just need a little clear space, indoors or in the garden." },
    { q: "How long is a session and what does it cost?", a: "Sessions are focused 45-minute one-to-one visits, with partner and small-group options. Prices are on the packages page, and the first conversation is free." },
    { q: "What if the travel or times don't work?", a: "The same coaching is available online, or as a mix of the two where practical. Just ask." },
  ];
  const crumbs = [["Areas", "/areas"], ...(region ? [[region.name, areaPath(place.region)]] : []), [hub.name, areaPath(hub.slug)], [name, path]];
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Home personal training in ${name}`, `Personal training at your home in ${name}, covered from ${hub.name}.`, path, name)} />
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
    { q: `Who is a home personal trainer near ${name}?`, a: `I am a mobile personal trainer based in Axminster with 23 years' coaching experience, including 10 in Dubai. I bring all equipment to homes in ${name} and nearby, for one-to-one, partner and small group sessions. A free 15-minute call is the first step.` },
    { q: `Do you offer home personal training in ${name}?`, a: `Yes. I travel from Axminster and bring the equipment. ${town.local}` },
    { q: `Do I need a gym or equipment in ${name}?`, a: "No. Everything needed for the session comes with me. You just need a little clear space." },
    { q: "What if the times or travel don't work?", a: "The same coaching is available online, or as a mix of the two where practical." },
  ];
  const crumbs = [["Areas", "/areas"], ...(region ? [[region.name, areaPath(place.region)]] : []), [name, path]];

  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Home personal training in ${name}`, town.angle, path, [name, ...villagesNear(slug).map((v) => v.name)])} />
      <JsonLd data={faqSchema(faqs)} />
      <TownPage place={place} faqs={faqs} crumbs={crumbs} />
      <SectionStack key={slug} root=".ar" settle />
    </ArFx>
  );
}

function Region({ slug }) {
  const region = regions[slug];
  const path = areaPath(slug);
  const faqs = [
    { q: `Is there a home personal trainer who comes to me in ${region.name}?`, a: `Yes. I am a mobile personal trainer based in Axminster with 23 years' coaching experience, including 10 in Dubai. I bring all equipment to homes across ${region.name}, so there is no gym to travel to.` },
    { q: `Which towns and villages in ${region.name} do you cover?`, a: "Every town and village listed on this page has its own page, and the list is a guide rather than a limit. If you are nearby, just ask." },
    { q: "Do I need a gym or equipment at home?", a: "No. Everything needed for the session comes with me. You just need a little clear space, indoors or in the garden." },
    { q: "What if the times or travel don't work?", a: "The same coaching is available online, or as a mix of the two where practical." },
  ];
  const crumbs = [["Areas", "/areas"], [region.name, path]];
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(`Home personal training in ${region.name}`, region.intro, path, region.name)} />
      <JsonLd data={faqSchema(faqs)} />
      <RegionPage slug={slug} region={region} faqs={faqs} crumbs={crumbs} />
      <SectionStack key={slug} root=".ar" settle />
    </ArFx>
  );
}
