import HeroFx from "../motion/HeroFx";
import VideoLoop from "../motion/VideoLoop";
import Climb from "./Climb";
import { Balloon, Birds, Lace, Sapling, Tractor } from "./Bridges";
import { Around, Book, Crumbs, Head, HeroActions } from "./Shared";
import { miles } from "@/lib/geo";

const hills = [["M0 180 Q180 40 380 120 T760 80 T1180 110 T1440 70 V320 H0Z", 1], ["M0 210 Q260 120 520 190 T1000 160 T1440 180 V320 H0Z", 2]];

export default function Honiton({ town, place, villages, neighbours, faqs, crumbs }) {
  return (
    <>
      <HeroFx className="ar-hero hn-hero">
        <span className="hn-sun" aria-hidden="true" />
        <Balloon />
        <Birds />
        <div className="wrap hn-copy">
          <Crumbs items={crumbs} />
          <p className="ar-kicker">Private coaching in Honiton</p>
          <h1 className="hn-h1">Your personal trainer in <em>Honiton.</em></h1>
          <p className="ar-lead">Experienced, personalised fitness coaching for the over-40s, delivered in the privacy of your own home.</p>
          <HeroActions town="Honiton" ghost="x-btn-ghost" />
        </div>
        <div className="hn-land">
          {hills.map(([d, n]) => <svg key={n} className={`hn-hill hn-hill${n}`} viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true"><path d={d} /></svg>)}
          <div className="hn-window"><VideoLoop name="bandpull" label="Nick Kelly doing resistance band pulls by the sea" eager /></div>
          <svg className="hn-hill hn-hill3" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true"><path d="M0 268 Q220 225 470 280 T940 272 T1440 260 V320 H0Z" /></svg>
        </div>
      </HeroFx>

      <Climb goal={town.goal} />

      <section className="ar-sec hn-fields-sec" aria-labelledby="hn-fields-h">
        <div className="wrap">
          <Head mid id="hn-fields-h" kicker="Where I come to you" title={<>Town, lanes and <em>hillside.</em></>}>{town.local}</Head>
          <ul className="hn-fields">
            <li data-a="field" style={{ "--i": 0 }} className="hn-home"><b>Honiton</b><small>High Street and around</small></li>
            {villages.map((v, i) => (
              <li key={v.slug} data-a="field" style={{ "--i": i + 1 }}><b>{v.name}</b><small>about {miles(place, v).toFixed(0)} miles</small></li>
            ))}
            <li data-a="field" style={{ "--i": villages.length + 1 }} className="hn-ask"><b>Somewhere else?</b><small>Just ask, or train online</small></li>
          </ul>
          <Tractor />
        </div>
      </section>

      <Book town={town} photo="/photos/client-overhead.jpg" position="50% 25%" bridge={<Sapling />} />
      <Around slug="honiton" name="Honiton" neighbours={neighbours} faqs={faqs} bridge={<Lace />} fx="flip" />
    </>
  );
}
