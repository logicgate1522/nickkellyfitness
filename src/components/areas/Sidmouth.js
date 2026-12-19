import VideoLoop from "../motion/VideoLoop";
import Icon from "../Icon";
import Panels from "./Panels";
import { Anchor, Lighthouse, Lookout, Tide } from "./Bridges";
import { Around, Book, Crumbs, Head, HeroActions } from "./Shared";

const wave = "M0 40 Q180 0 360 40 T720 40 T1080 40 T1440 40 T1800 40 T2160 40 T2520 40 T2880 40 V100 H0Z";
const route = "M20 150 C 130 40, 220 200, 330 120 S 520 40, 640 130 S 860 200, 980 70";
const stops = [["The seafront", "Where the town meets the sea", 20, 150], ["Sidford", "Up the road, same session", 330, 120], ["The Sid valley", "Lanes, homes and gardens", 640, 130], ["Salcombe & Peak Hill", "Climbs worth training for", 980, 70]];

export default function Sidmouth({ town, neighbours, faqs, crumbs }) {
  return (
    <>
      <section className="ar-hero sd-hero">
        <VideoLoop name="kettlebell" className="sd-video" eager />
        <Lookout />
        <div className="wrap sd-copy">
          <Crumbs items={crumbs} />
          <p className="ar-kicker">Private coaching in Sidmouth</p>
          <h1 className="sd-h1"><span>Your personal trainer</span> <span>in <em>Sidmouth.</em></span></h1>
          <p className="ar-lead">Experienced, personalised fitness coaching for the over-40s, delivered in the privacy of your own home.</p>
          <HeroActions town="Sidmouth" />
        </div>
        <div className="sd-tide" aria-hidden="true">
          {[1, 2, 3].map((n) => <svg key={n} viewBox="0 0 2880 100" preserveAspectRatio="none"><path d={wave} /></svg>)}
        </div>
      </section>

      <Panels goal={town.goal} />

      <section className="ar-sec sd-route br-flank" aria-labelledby="sd-route-h">
        <Lighthouse />
        <div className="wrap">
          <Head mid id="sd-route-h" kicker="Where I come to you" title={<>From the seafront <em>to the valley.</em></>}>{town.local}</Head>
          <div className="sd-map" data-a="route">
            <svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path className="sd-line" d={route} pathLength="100" /></svg>
            <ol>
              {stops.map(([name, text, x, y], i) => (
                <li key={name} style={{ "--x": `${x / 10}%`, "--y": `${y / 2.2}%`, "--i": i }}>
                  <span><Icon name={i === 3 ? "star" : i ? "home" : "pin"} size={20} /></span>
                  <p><b>{name}</b><small>{text}</small></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Book town={town} photo="/photos/client-bosu.jpg" bridge={<Tide />} />
      <Around slug="sidmouth" name="Sidmouth" neighbours={neighbours} faqs={faqs} bridge={<Anchor />} fx="wash" />
    </>
  );
}
