import Link from "next/link";
import Counties from "@/components/areas/Counties";
import CoverageFinder from "@/components/areas/CoverageFinder";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import ArFx from "@/components/areas/ArFx";
import { CallMock, Drive, Radar } from "@/components/areas/Bridges";
import HeroStage from "@/components/areas/HeroStage";
import Ruler from "@/components/areas/Ruler";
import { Crumbs, Head } from "@/components/areas/Shared";
import VideoLoop from "@/components/motion/VideoLoop";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { places } from "@/lib/areas";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Areas Covered in Devon, Dorset & Somerset",
  description: "Towns and villages within about 45 minutes of Axminster where Nick Kelly offers at-home personal training, with online coaching everywhere else.",
  path: "/areas",
});

export default function Areas() {
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema([["Areas", "/areas"]])} />

      <section className="ar-hero hb-hero">
        <HeroStage>
          <Crumbs items={[["Areas", "/areas"]]} />
          <p className="ar-kicker">Areas covered</p>
          <h1 className="hb-h1">
            <span><span>Personal trainer</span></span> <span><span>across East Devon</span></span> <span><span><em>and beyond.</em></span></span>
          </h1>
          <p className="ar-lead">Around 45 minutes&apos; drive across East Devon, West Dorset and South Somerset. Further away? We train online.</p>
          <div className="ar-actions">
            <EnquireButton className="x-btn x-btn-primary" train="home">Request local training <Icon name="arrow" size={18} /></EnquireButton>
            <a className="x-btn x-btn-outline" href="#map"><Icon name="pin" size={18} /> Find my town</a>
          </div>
        </HeroStage>
        <div className="hb-ticker" aria-hidden="true">
          <div>{[0, 1].map((k) => <p key={k}>{places.slice(0, 22).map((p) => <span key={p.slug}>{p.name}</span>)}</p>)}</div>
        </div>
      </section>

      <section className="ar-sec hb-map" id="map" aria-labelledby="hb-map-h">
        <div className="wrap">
          <Head mid id="hb-map-h" kicker="The map" title={<>{places.length} places, <em>one front door.</em></>}>Tell us where you live. You&apos;ll have your answer in seconds.</Head>
          <CoverageFinder />
        </div>
      </section>

      <section className="hb-regions" aria-labelledby="hb-reg-h">
        <Counties />
      </section>

      <section className="ar-sec hb-ruler br-flank" aria-labelledby="hb-ru-h">
        <Radar />
        <Drive />
        <div className="wrap">
          <Head mid id="hb-ru-h" kicker="How far is it?" title={<>Measure it <em>from base.</em></>} />
          <Ruler />
        </div>
      </section>

      <section className="hb-online" aria-labelledby="hb-on-h">
        <VideoLoop name="talk" className="hb-online-video" />
        <div className="wrap br-has hb-on-grid">
          <div data-a="up">
            <p className="ar-kicker">Beyond the map</p>
            <h2 id="hb-on-h">Can&apos;t see where <em>you live?</em></h2>
            <p>Ask anyway. If I can&apos;t travel to you, I can coach you online, live from your living room.</p>
            <div className="ar-actions">
              <EnquireButton className="x-btn x-btn-primary" train="online">Ask about online <Icon name="arrow" size={18} /></EnquireButton>
              <Link className="x-btn x-btn-outline" href="/online-personal-training">How it works</Link>
            </div>
          </div>
          <CallMock />
        </div>
      </section>
      <SectionStack root=".ar" smallOnly settle round />
    </ArFx>
  );
}
