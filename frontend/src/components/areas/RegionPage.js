import SectionCta from "@/components/SectionCta";
import { Around, Book, Crumbs, Head, HeroActions } from "./Shared";
import RegionHero from "./RegionHero";
import HowStory from "./HowStory";
import Icon from "../Icon";
import { HUB } from "@/lib/geo";
import { places, towns } from "@/lib/areas";

const county = { "east-devon": "Devon", "west-dorset": "Dorset", "south-somerset": "Somerset" };
const photoFor = { "east-devon": "/photos/coast-lift.jpg", "west-dorset": "/photos/coast-press.jpg", "south-somerset": "/photos/kit-garden.jpg" };

// A region page: same hero order as a town page (crumbs, kicker, big title, lead, action, three facts, a live map), with the
// towns as the places to click, then the towns and villages in full, how it works, booking and questions.
export default function RegionPage({ slug, region, faqs, crumbs }) {
  const inRegion = places.filter((p) => p.region === slug);
  const townList = inRegion.filter((p) => towns[p.slug]);
  const villages = [];
  const baseIsTown = townList.some((t) => t.slug === HUB.slug);
  const photo = photoFor[slug] ?? "/photos/coast-lift.jpg";
  const book = { name: region.name, angle: region.intro };
  return (
    <>
      <section className="ar-hero vl-hero th-hero rg-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbs} />
            <p className="ar-kicker">{county[slug] ?? "Devon"} · Mobile personal training</p>
            <h1 className="vl-h1">Home personal trainer in <em>{region.name}.</em></h1>
            <p className="ar-lead">{region.intro}</p>
            <HeroActions town={region.name} />
            <ul className="vl-facts">
              <li><b>{townList.length}<small> towns</small></b><span>each with its own page</span></li>
              <li><b>45<small> min</small></b><span>drive from Axminster</span></li>
              <li><b>23<small> yrs</small></b><span>coaching experience</span></li>
            </ul>
          </div>
          <RegionHero region={region} towns={townList} villages={villages} base={HUB} baseIsTown={baseIsTown} />
        </div>
      </section>

      <section className="ar-sec vl-hs" aria-labelledby="vl-how-h">
        <div className="wrap">
          <div className="vl-hshead">
            <p className="vl-chip" data-a="up"><Icon name="chat" size={18} /><span><b>Free</b>15-minute chat</span></p>
            <Head mid id="vl-how-h" kicker="How it works" title={<>Three steps. <em>No guesswork.</em></>}>From first hello to the first rep in {region.name}.</Head>
            <p className="vl-chip vl-chip-r" data-a="up"><Icon name="home" size={18} /><span><b>At your home</b>45-minute sessions</span></p>
          </div>
          <HowStory name={region.name} hub="Axminster" />
          <SectionCta text="Three simple steps, and the first is free." train="home" />
        </div>
      </section>

      <Book town={book} photo={photo} position="50% 35%" />
      <Around slug={townList[0]?.slug ?? "axminster"} name={region.name} neighbours={[]} faqs={faqs} bridge={<span aria-hidden="true" />} fx="swing" hideNear />
    </>
  );
}
