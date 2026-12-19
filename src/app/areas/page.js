import Image from "next/image";
import Link from "next/link";
import AreaDirectory from "@/components/AreaDirectory";
import CoverageExplorer from "@/components/CoverageExplorer";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import ArFx from "@/components/areas/ArFx";
import { CallMock, Compass, Drive, Finder, Market, PaperPlane, Radar, Swell } from "@/components/areas/Bridges";
import Postcards from "@/components/areas/Postcards";
import Ruler from "@/components/areas/Ruler";
import { Crumbs, Head } from "@/components/areas/Shared";
import VideoLoop from "@/components/motion/VideoLoop";
import { JsonLd } from "@/components/sections";
import { places, regions, towns } from "@/lib/areas";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Areas Covered: East Devon, West Dorset & South Somerset",
  description: "Towns and villages within about 45 minutes of Axminster where Nick Kelly offers at-home personal training, with online coaching everywhere else.",
  path: "/areas",
});

const seals = [Compass, Swell, Market];
const art = { "east-devon": "/photos/coast-bands.jpg", "west-dorset": "/images/kettlebell-beach.jpg", "south-somerset": "/photos/partner-medball.jpg" };

export default function Areas() {
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema([["Areas", "/areas"]])} />

      <section className="ar-hero hb-hero">
        <div className="wrap hb-grid br-has">
          <div>
            <Crumbs items={[["Areas", "/areas"]]} />
            <p className="ar-kicker">Areas covered</p>
            <h1 className="hb-h1">
              <span><span>Local coaching,</span></span> <span><span>from Axminster</span></span> <span><span><em>outwards.</em></span></span>
            </h1>
            <p className="ar-lead">Around 45 minutes&apos; drive across East Devon, West Dorset and South Somerset. Further away? We train online.</p>
            <div className="ar-actions">
              <EnquireButton className="x-btn x-btn-primary" train="home">Request local training <Icon name="arrow" size={18} /></EnquireButton>
              <a className="x-btn x-btn-outline" href="#map"><Icon name="pin" size={18} /> Find my town</a>
            </div>
          </div>
          <PaperPlane />
          <Postcards />
        </div>
        <div className="hb-ticker" aria-hidden="true">
          <div>{[0, 1].map((k) => <p key={k}>{places.slice(0, 22).map((p) => <span key={p.slug}>{p.name}</span>)}</p>)}</div>
        </div>
      </section>

      <section className="ar-sec hb-map" id="map" aria-labelledby="hb-map-h">
        <div className="wrap">
          <Head mid id="hb-map-h" kicker="The map" title={<>{places.length} places, <em>one front door.</em></>}>Search your town, drag the map or tap a region.</Head>
          <CoverageExplorer layout="card" theme="day" title={false} guidesHref="#directory" guidesLabel="Browse the directory" />
        </div>
      </section>

      <section className="ar-sec hb-regions" aria-labelledby="hb-reg-h">
        <div className="wrap">
          <Head mid id="hb-reg-h" kicker="Three counties" title={<>Coast, vale and <em>market town.</em></>} />
          <ol className="hb-stack">
            {Object.entries(regions).map(([slug, r], i) => {
              const Seal = seals[i];
              return (
              <li key={slug} style={{ "--i": i }}>
                <Seal />
                <div className="hb-card">
                  <span className="hb-num" aria-hidden="true">0{i + 1}</span>
                  <h3>{r.name}</h3>
                  <p>{r.intro}</p>
                  <ul>
                    {places.filter((p) => p.region === slug && towns[p.slug]).slice(0, 7).map((p) => <li key={p.slug}><Link href={`/areas/${p.slug}`}>{p.name}</Link></li>)}
                  </ul>
                  <Link className="x-btn x-btn-white" href={`/areas/${slug}`}>Explore {r.name} <Icon name="arrow" size={18} /></Link>
                </div>
                <div className="hb-photo"><Image src={art[slug]} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
              </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="ar-sec hb-ruler br-flank" aria-labelledby="hb-ru-h">
        <Radar />
        <Drive />
        <div className="wrap">
          <Head mid id="hb-ru-h" kicker="How far is it?" title={<>Measure it <em>from base.</em></>} />
          <Ruler />
        </div>
      </section>

      <section className="ar-sec hb-dir" id="directory" aria-labelledby="hb-dir-h">
        <div className="wrap br-under">
          <Finder />
          <Head id="hb-dir-h" kicker="Directory" title={<>Find your town <em>or village.</em></>} />
          <AreaDirectory />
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
    </ArFx>
  );
}
