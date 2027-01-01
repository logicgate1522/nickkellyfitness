"use client";
import Link from "next/link";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import SectionCta from "@/components/SectionCta";
import VideoLoop from "@/components/motion/VideoLoop";
import { major, places } from "@/lib/areas";
import { AREAS_PAGE, areasPageDefaults as defaults } from "@/lib/blocks/areas";
import { CallMock } from "./Bridges";
import Counties from "./Counties";
import CoverageFinder from "./CoverageFinder";
import HeroStage from "./HeroStage";
import Ruler from "./Ruler";
import { Crumbs, crumbItems, Head } from "./Shared";

// The places in the moving strip under the hero: the main towns, from the place list itself.
const ticker = places.filter((p) => major.includes(p.slug));

// /areas: ONE block, "areas-page" (lib/blocks/areas.js). The town checker is its own block (CoverageFinder).
export default function AreasBody() {
  const { data, hidden, E, editButton, editMode } = useCms(AREAS_PAGE, defaults, { label: "Areas page" });
  if (hidden) return null;
  const copy = { ...data, E, editMode };
  return (
    <>
      {editButton}
      <section className="ar-hero hb-hero">
        <HeroStage data={copy}>
          <Crumbs items={crumbItems(copy)} home={<E.Text path="home" />} />
          <p className="ar-kicker"><E.Text path="kicker" /></p>
          <h1 className="hb-h1">
            <span><span><E.Text path="title1" /></span></span> <span><span><E.Text path="title2" /></span></span> <span><span><em><E.Text path="title3" /></em></span></span>
          </h1>
          <p className="ar-lead"><E.Text path="lead" /></p>
          <div className="ar-actions">
            <EnquireButton className="x-btn x-btn-primary" train="home"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
            <a className="x-btn x-btn-outline" href="#map"><Icon name="pin" size={18} /> <E.Text path="findTown" /></a>
          </div>
        </HeroStage>
        <div className="hb-ticker" aria-hidden="true">
          <div>{[0, 1].map((_, k) => <p key={k}>{ticker.map((p) => <span key={p.slug}>{p.name}</span>)}</p>)}</div>
        </div>
      </section>

      <section className="ar-sec hb-map" id="map" aria-labelledby="hb-map-h">
        <div className="wrap">
          <Head mid id="hb-map-h" kicker={<E.Text path="mapKicker" />} title={<><E.Text path="mapTitle" /><em><E.Text path="mapTitleEm" /></em><E.Text path="mapTitleEnd" /></>}><E.Text path="mapSub" /></Head>
          <CoverageFinder />
        </div>
      </section>

      <section className="hb-regions" aria-labelledby="hb-reg-h">
        <Counties data={copy} />
        <div className="wrap"><SectionCta text={<E.Text path="countiesCta" />} label={<E.Text path="cta" />} train="home" /></div>
      </section>

      <section className="ar-sec hb-ruler" aria-labelledby="hb-ru-h">
        <div className="wrap">
          <Head mid id="hb-ru-h" kicker={<E.Text path="rulerKicker" />} title={<><E.Text path="rulerTitle" /><em><E.Text path="rulerTitleEm" /></em></>} />
          <Ruler data={copy} />
          <SectionCta text={<E.Text path="rulerCta" />} label={<E.Text path="cta" />} train="home" />
        </div>
      </section>

      <section className="hb-online" aria-labelledby="hb-on-h">
        <VideoLoop name="talk" className="hb-online-video" />
        <div className="wrap br-has hb-on-grid">
          <div data-a="up">
            <p className="ar-kicker"><E.Text path="onlineKicker" /></p>
            <h2 id="hb-on-h"><E.Text path="onlineTitle" /><em><E.Text path="onlineTitleEm" /></em></h2>
            <p><E.Text path="onlineText" /></p>
            <div className="ar-actions">
              <EnquireButton className="x-btn x-btn-primary" train="online"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
              <Link className="x-btn x-btn-outline" href={data.onlineHref}><E.Text path="onlineLink" /><E.Link path="onlineHref" /></Link>
            </div>
          </div>
          <CallMock />
        </div>
      </section>
    </>
  );
}
