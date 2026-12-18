import Image from "next/image";
import Icon from "../Icon";
import HeroFx from "../motion/HeroFx";
import Sequence from "../motion/Sequence";
import { Heartbar } from "./Art";
import QuickBook from "./QuickBook";
import { waLink, waMessages } from "@/lib/site";

const lines = ["Private personal", "trainer who", "comes to you."];
const assure = ["All equipment supplied", "Home or online", "No contracts"];

// One idea, instantly clear: a personal trainer who comes to you in East Devon. Nick is the picture;
// the kettlebell clip, the years chip and the booking card each sit in their own space around him.
export default function Hero() {
  return (
    <HeroFx className="nh">
      <div className="nh-media">
        <Image className="nh-photo" src="/images/nick-hero.jpg" alt="Nick Kelly, private personal trainer, in his training space" fill priority quality={80} sizes="100vw" />
        <figure className="nh-kb">
          <Sequence name="kb" count={60} ratio={1.1397} from={1} to={11} fps={9} label="Nick Kelly performing a kettlebell press" />
          <figcaption className="nh-tag">Kettlebell press</figcaption>
        </figure>
        <div className="nh-chip"><strong>23</strong> years coaching</div>
      </div>
      <div className="fx-chalk" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ "--n": i }} />)}</div>

      <div className="wrap nh-grid">
        <div className="nh-copy">
          <h1>
            {lines.map((t, i) => (
              <span key={t} style={{ "--i": i }}>{t}</span>
            ))}
          </h1>
          <Heartbar className="nh-bell" />
          <p className="nh-lead">Personal coaching for adults over 40, at your home or online.</p>
          <p className="nh-sub"><Icon name="pin" size={20} /> Axminster &amp; East Devon</p>
          <div className="nh-cta">
            <a className="x-btn x-btn-call" href="#book" data-magnetic>Book a free consultation <Icon name="arrow" size={18} /></a>
            <a className="x-btn x-btn-outline" href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
          </div>
        </div>
        <ul className="nh-assure">{assure.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="nh-form"><QuickBook /></div>
      </div>
    </HeroFx>
  );
}
