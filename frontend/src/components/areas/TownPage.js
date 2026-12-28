import SectionCta from "@/components/SectionCta";
import { Around, Book, Crumbs, Head, HeroActions, shots } from "./Shared";
import HowStory from "./HowStory";
import TownHero from "./TownHero";
import TownLocal from "./TownLocal";
import Icon from "../Icon";
import { HUB, miles } from "@/lib/geo";
import { neighbourTowns, regions, towns } from "@/lib/areas";

const photoFor = { "east-devon": "/photos/coast-lift.jpg", "west-dorset": "/photos/coast-press.jpg", "south-somerset": "/photos/kit-garden.jpg", exeter: "/photos/coast-lift.jpg" };
const bearing = (a, b) => ((Math.atan2((b.lng - a.lng) * 0.633, b.lat - a.lat) * 180) / Math.PI + 360) % 360;

// A town page: a radar of every village I cover from here, the local picture, how it works, booking and questions.
export default function TownPage({ place, faqs, crumbs }) {
  const { name, slug } = place;
  const town = towns[slug];
  const region = regions[place.region];
  const kind = "towns";
  const list = neighbourTowns(slug, 4);
  const items = list.map((p) => ({ slug: p.slug, name: p.name, miles: miles(place, p), bearing: bearing(place, p) }));
  const fromBase = miles(HUB, place);
  const photo = shots[slug] ?? photoFor[place.region] ?? "/photos/coast-lift.jpg";
  return (
    <>
      <section className="ar-hero vl-hero th-hero">
        <div className="wrap vl-grid">
          <div>
            <Crumbs items={crumbs} />
            <p className="ar-kicker">{region?.name ?? "Devon"} · Mobile personal training</p>
            <h1 className="vl-h1">Home personal trainer in <em>{name}.</em></h1>
            <p className="ar-lead">{town.angle}</p>
            <HeroActions town={name} />
            <ul className="vl-facts">
              <li><b>{items.length}<small> {kind === "villages" ? (items.length === 1 ? "village" : "villages") : "nearby towns"}</small></b><span>{kind === "villages" ? `covered around ${name}` : "also covered close by"}</span></li>
              <li><b>{fromBase < 1 ? "<1" : Math.round(fromBase)}<small> mi</small></b><span>from the Axminster base</span></li>
              <li><b>23<small> yrs</small></b><span>coaching experience</span></li>
            </ul>
          </div>
          <TownHero town={{ name }} items={items} kind={kind} />
        </div>
      </section>

      <section className="ar-sec tl-sec" aria-labelledby="tl-h">
        <TownLocal name={name} town={town} photo={photo} />
        <div className="wrap"><SectionCta text={`Train at home in ${name}. Book a free consultation.`} train="home" /></div>
      </section>

      <section className="ar-sec vl-hs" aria-labelledby="vl-how-h">
        <div className="wrap">
          <div className="vl-hshead">
            <p className="vl-chip" data-a="up"><Icon name="chat" size={18} /><span><b>Free</b>15-minute chat</span></p>
            <Head mid id="vl-how-h" kicker="How it works" title={<>Three steps. <em>No guesswork.</em></>}>From first hello to the first rep in {name}.</Head>
            <p className="vl-chip vl-chip-r" data-a="up"><Icon name="home" size={18} /><span><b>At your home</b>45-minute sessions</span></p>
          </div>
          <HowStory name={name} hub="Axminster" />
          <SectionCta text="Three simple steps, and the first is free." train="home" />
        </div>
      </section>

      <Book town={town} photo={photo} position="50% 35%" />
      <Around slug={slug} name={name} neighbours={neighbourTowns(slug, 4)} faqs={faqs} bridge={<span aria-hidden="true" />} fx="swing" hideNear />
    </>
  );
}
