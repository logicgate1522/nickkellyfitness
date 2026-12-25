import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import { site } from "@/lib/site";
import HeroFx from "../motion/HeroFx";
import Sequence from "../motion/Sequence";
import QuickBook from "./QuickBook";


const lines = ["Private home", "personal training", "in Axminster", "& East Devon."];
const assure = ["I come to you", "I bring all the equipment", "Free 15-minute consultation"];

// One idea, instantly clear: private home personal training in Axminster and East Devon. I am the picture;
// the kettlebell clip, the years chip and the booking card each sit in their own space around me.
export default function Hero() {
  return (
    <HeroFx className="nh">
      <div className="nh-media">
        <Image className="nh-photo" src="/images/nick-hero-cutout.png" alt="Nick Kelly, home personal trainer in Axminster, East Devon" fill priority quality={80} sizes="100vw" />
        <figure className="nh-kb">
          <Sequence name="kb" count={60} ratio={1.1397} from={1} to={11} fps={9} label="Nick Kelly performing a kettlebell press" />
          <figcaption className="nh-tag">Kettlebell press</figcaption>
        </figure>
        <div className="nh-chip"><strong>23</strong> years coaching</div>
      </div>

      <div className="wrap nh-grid">
        <div className="nh-copy">
          <p className="nh-hi">Hi, I&apos;m Nick Kelly</p>
          <h1>
            {lines.map((t, i) => (
              <span key={t} style={{ "--i": i }}>{t}</span>
            ))}
          </h1>
          <p className="nh-lead">I bring the whole session to your home, with every piece of equipment. I coach adults over 40 one to one, with 23 years&apos; experience.</p>
          <p className="nh-sub"><a href={site.google.url} target="_blank" rel="noopener noreferrer"><Icon name="star" size={18} /> {site.google.rating} from {site.google.count} Google reviews</a></p>
          <div className="nh-cta">
            <Link className="x-btn x-btn-call" href="/book" data-magnetic>Book a free consultation <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
        <ul className="nh-assure">{assure.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="nh-form"><QuickBook /></div>
      </div>
    </HeroFx>
  );
}
