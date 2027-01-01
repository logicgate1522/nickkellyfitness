"use client";
import { useMemo } from "react";
import { useCms } from "@/components/cms/useCms";
import SectionCta from "@/components/SectionCta";
import { places, neighbourTowns, towns } from "@/lib/areas";
import { townBlock, townCopy } from "@/lib/blocks/areas";
import { miles } from "@/lib/geo";
import { useStable } from "@/lib/useStable";
import AreaFaq from "./AreaFaq";
import Book from "./BookVisual";
import HowSection from "./HowStory";
import { Crumbs, crumbItems, HeroActions } from "./Shared";
import TownHero from "./TownHero";
import TownLocal from "./TownLocal";

const bearing = (a, b) => ((Math.atan2((b.lng - a.lng) * 0.633, b.lat - a.lat) * 180) / Math.PI + 360) % 360;

// A town page: a radar of the towns I cover close by, the local picture, how it works, booking and questions.
// ONE block per town, "town-<slug>", whose defaults are that town's copy from lib/areas.js (lib/blocks/areas.js).
// The radar's names and distances are the place list itself (lib/areas.js), not page copy.
export default function TownPage({ slug }) {
  const town = towns[slug];
  const { name } = town;
  const defaults = useStable(townCopy(slug));
  const { data, hidden, E, editButton, editMode } = useCms(townBlock(slug), defaults, { label: `Town page: ${name}` });
  const items = useMemo(() => {
    const place = places.find((p) => p.slug === slug);
    return neighbourTowns(slug, 4).map((p) => ({ slug: p.slug, name: p.name, miles: miles(place, p), bearing: bearing(place, p) }));
  }, [slug]);
  if (hidden) return null;
  const copy = { ...data, E, editMode };
  const cta = <E.Text path="cta" />;
  return (
    <>
      {editButton}
      <section className="ar-hero vl-hero th-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbItems(copy)} home={<E.Text path="home" />} />
            <p className="ar-kicker"><E.Text path="kicker" /></p>
            <h1 className="vl-h1"><E.Text path="title" /><em><E.Text path="titleEm" /></em></h1>
            <p className="ar-lead"><E.Text path="lead" /></p>
            <HeroActions town={name} label={cta} />
            <ul className="vl-facts">
              {data.facts.map((f, i) => (
                <li key={i}><E.Item path="facts" index={i} /><b><E.Text path={`facts.${i}.num`} /><small><E.Text path={`facts.${i}.unit`} /></small></b><span><E.Text path={`facts.${i}.text`} /></span></li>
              ))}
            </ul>
            <E.Add path="facts" label="Add fact" />
          </div>
          <TownHero town={{ name }} items={items} kind="towns" />
        </div>
      </section>

      <section className="ar-sec tl-sec" aria-labelledby="tl-h">
        <TownLocal data={copy} />
        <div className="wrap"><SectionCta text={<E.Text path="localCta" />} label={cta} train="home" /></div>
      </section>

      <HowSection sub={<E.Text path="howSub" />} arrive={<E.Text path="howArrive" />} door={<E.Text path="howDoor" />} />

      <Book kicker={<E.Text path="bookKicker" />} lead={<E.Text path="lead" />} plan={<E.Text path="bookPlan" />} come={<E.Text path="bookCome" />} photo={data.photo} position="50% 35%" service={`Home personal training in ${name}`} />
      <AreaFaq entry={copy} />
    </>
  );
}
