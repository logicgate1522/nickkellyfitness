import MeetVideo from "../motion/MeetVideo";
import Icon from "../Icon";
import DayDial from "./DayDial";
import { Chatter, Cottage, Footsteps, Week, Windmill } from "./Bridges";
import { Around, Book, Crumbs, Head, HeroActions } from "./Shared";
import { miles } from "@/lib/geo";

export default function Axminster({ town, place, villages, neighbours, faqs, crumbs }) {
  // North at the top; each arm points east or west of the post as the village really lies.
  const arms = [...villages].sort((a, b) => b.lat - a.lat);
  return (
    <>
      <section className="ar-hero ax-hero">
        <div className="wrap ax-grid br-has">
          <div>
            <Crumbs items={crumbs} />
            <p className="ar-kicker">Home base · Private coaching</p>
            <h1 className="ax-h1">Your personal trainer in <em>Axminster.</em></h1>
            <p className="ar-lead">Experienced, personalised fitness coaching for the over-40s, delivered in the privacy of your own home.</p>
            <HeroActions town="Axminster" />
          </div>
          <Footsteps />
          <div className="ax-stage">
            <span className="ax-rings" aria-hidden="true"><i /><i /><i /></span>
            <span className="ax-pin" aria-hidden="true"><Icon name="pin" size={34} /></span>
            <MeetVideo className="ax-video" />
            <ul className="ax-tags">
              {villages.slice(0, 4).map((v, i) => <li key={v.slug} style={{ "--i": i }}>{v.name}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <DayDial local={town.local} goal={town.goal} />

      <section className="ar-sec ax-post br-flank" aria-labelledby="ax-post-h">
        <Cottage />
        <Windmill />
        <div className="wrap">
          <Head mid id="ax-post-h" kicker="Where I come to you" title={<>Every road starts <em>here.</em></>}>Axminster and the neighbouring villages are the easiest to fit into your week.</Head>
          <div className="ax-sign" data-a="sign">
            <span className="ax-pole" aria-hidden="true"><b><Icon name="home" size={22} /></b></span>
            <ul>
              {arms.map((v, i) => (
                <li key={v.slug} data-side={v.lng >= place.lng ? "r" : "l"} style={{ "--i": i }}>
                  <span><b>{v.name}</b><small>{miles(place, v).toFixed(1)} mi</small></span>
                </li>
              ))}
            </ul>
          </div>
          <p className="ar-fine">Approximate straight-line distances from Axminster.</p>
        </div>
      </section>

      <Book town={town} photo="/photos/client-mobility.jpg" position="50% 25%" bridge={<Week />} />
      <Around slug="axminster" name="Axminster" neighbours={neighbours} faqs={faqs} bridge={<Chatter />} fx="swing" />
    </>
  );
}
