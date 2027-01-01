"use client";
import { useMemo } from "react";
import { useCms } from "@/components/cms/useCms";
import { places, regions, towns } from "@/lib/areas";
import { regionBlock, regionCopy } from "@/lib/blocks/areas";
import { HUB } from "@/lib/geo";
import { useStable } from "@/lib/useStable";
import AreaFaq from "./AreaFaq";
import Book from "./BookVisual";
import HowSection from "./HowStory";
import RegionHero from "./RegionHero";
import { Crumbs, crumbItems, HeroActions } from "./Shared";

const NO_VILLAGES = [];

// A region page: same hero order as a town page (crumbs, kicker, big title, lead, action, three facts, a live map), with the
// towns as the places to click, then how it works, booking and questions.
// ONE block per region, "region-<slug>" (lib/blocks/areas.js); the map's towns are the place list itself (lib/areas.js).
export default function RegionPage({ slug }) {
  const region = regions[slug];
  const defaults = useStable(regionCopy(slug));
  const { data, hidden, E, editButton, editMode } = useCms(regionBlock(slug), defaults, { label: `Region page: ${region.name}` });
  const townList = useMemo(() => places.filter((p) => p.region === slug && towns[p.slug]), [slug]);
  if (hidden) return null;
  const baseIsTown = townList.some((t) => t.slug === HUB.slug);
  const copy = { ...data, E, editMode };
  return (
    <>
      {editButton}
      <section className="ar-hero vl-hero th-hero rg-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbItems(copy)} home={<E.Text path="home" />} />
            <p className="ar-kicker"><E.Text path="kicker" /></p>
            <h1 className="vl-h1"><E.Text path="title" /><em><E.Text path="titleEm" /></em></h1>
            <p className="ar-lead"><E.Text path="lead" /></p>
            <HeroActions town={region.name} label={<E.Text path="cta" />} />
            <ul className="vl-facts">
              {data.facts.map((f, i) => (
                <li key={i}><E.Item path="facts" index={i} /><b><E.Text path={`facts.${i}.num`} /><small><E.Text path={`facts.${i}.unit`} /></small></b><span><E.Text path={`facts.${i}.text`} /></span></li>
              ))}
            </ul>
            <E.Add path="facts" label="Add fact" />
          </div>
          <RegionHero region={region} towns={townList} villages={NO_VILLAGES} base={HUB} baseIsTown={baseIsTown} labels={{ towns: <E.Text path="mapTowns" />, villages: <E.Text path="mapVillages" />, base: data.mapBase }} />
        </div>
      </section>

      <HowSection sub={<E.Text path="howSub" />} arrive={<E.Text path="howArrive" />} door={<E.Text path="howDoor" />} />

      <Book kicker={<E.Text path="bookKicker" />} lead={<E.Text path="lead" />} plan={<E.Text path="bookPlan" />} come={<E.Text path="bookCome" />} photo={data.photo} photoTool={<E.Image path="photo" />} position="50% 35%" service={`Home personal training in ${region.name}`} />
      <AreaFaq entry={copy} />
    </>
  );
}
