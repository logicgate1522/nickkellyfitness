import SectionCta from "@/components/SectionCta";
import Link from "next/link";
import Counties from "@/components/areas/Counties";
import CoverageFinder from "@/components/areas/CoverageFinder";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import ArFx from "@/components/areas/ArFx";
import { CallMock } from "@/components/areas/Bridges";
import HeroStage from "@/components/areas/HeroStage";
import Ruler from "@/components/areas/Ruler";
import { Crumbs, Head } from "@/components/areas/Shared";
import VideoLoop from "@/components/motion/VideoLoop";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { major, places } from "@/lib/areas";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home Personal Trainer Areas: Devon, Dorset & Somerset",
  description: "Home personal training across East Devon from Axminster to Exeter, plus West Dorset and Somerset. Nick Kelly comes to you; online coaching elsewhere.",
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
            <span><span>Home personal trainer</span></span> <span><span>across East Devon</span></span> <span><span><em>and beyond.</em></span></span>
          </h1>
          <p className="ar-lead">I travel around 45 minutes&apos; drive across East Devon, West Dorset and Somerset. Further away? I can coach you online.</p>
          <div className="ar-actions">
            <EnquireButton className="x-btn x-btn-primary" train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            <a className="x-btn x-btn-outline" href="#map"><Icon name="pin" size={18} /> Find my town</a>
          </div>
        </HeroStage>
        <div className="hb-ticker" aria-hidden="true">
          <div>{[0, 1].map((k) => <p key={k}>{places.filter((p) => major.includes(p.slug)).map((p) => <span key={p.slug}>{p.name}</span>)}</p>)}</div>
        </div>
      </section>

      <section className="ar-sec hb-map" id="map" aria-labelledby="hb-map-h">
        <div className="wrap">
          <Head mid id="hb-map-h" kicker="The map" title={<>The main towns within <em>45 minutes</em> of Axminster.</>}>Tell us where you live. You&apos;ll have your answer in seconds.</Head>
          <CoverageFinder />
        </div>
      </section>

      <section className="hb-regions" aria-labelledby="hb-reg-h">
        <Counties />
        <div className="wrap"><SectionCta text="See your town on the list? Book a free consultation." train="home" /></div>
      </section>

      <section className="ar-sec hb-ruler" aria-labelledby="hb-ru-h">
        <div className="wrap">
          <Head mid id="hb-ru-h" kicker="How far is it?" title={<>Measure it <em>from base.</em></>} />
          <Ruler />
          <SectionCta text="Within 45 minutes of Axminster? I come to you." train="home" />
        </div>
      </section>

      <section className="hb-online" aria-labelledby="hb-on-h">
        <VideoLoop name="talk" className="hb-online-video" />
        <div className="wrap br-has hb-on-grid">
          <div data-a="up">
            <p className="ar-kicker">Beyond the map</p>
            <h2 id="hb-on-h">Can&apos;t see where <em>you live?</em></h2>
            <p>Ask anyway. If I can&apos;t travel to you, I can give you a personal plan online and check in with you regularly.</p>
            <div className="ar-actions">
              <EnquireButton className="x-btn x-btn-primary" train="online">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
              <Link className="x-btn x-btn-outline" href="/online-personal-training">How it works</Link>
            </div>
          </div>
          <CallMock />
        </div>
      </section>
      <SectionStack root=".ar" settle round />
    </ArFx>
  );
}
