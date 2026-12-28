import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import { money, pricing, programmes } from "@/lib/content";
import { site } from "@/lib/site";
import HeroFit from "./HeroFit";
import HeroFx from "../motion/HeroFx";


const lines = ["Personal training", "at your location"];
const ethos = [
  ["Fitness", "Strength, mobility and stamina, built around you."],
  ["Mindset", "Confidence and habits that last."],
  ["Wellbeing", "Energy, sleep and recovery, every day."],
];
const goals = ["Strong for the years ahead", "Moving without pain", "A healthy weight", "Confidence again"];
const assure = ["I come to you", "I bring all the equipment", "Free 15-minute consultation"];

// One idea, instantly clear: private home personal training in Axminster and East Devon. I am the picture;
// the kettlebell clip, the years chip and the booking card each sit in their own space around me.
export default function Hero() {
  return (
    <HeroFx className="nh">
      <HeroFit />
      <div className="nh-media">
        <Image className="nh-photo" src="/images/nick-hero-beanie.png" alt="Nick Kelly, home personal trainer in Axminster, East Devon" fill priority quality={80} sizes="100vw" />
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
          <p className="nh-pillars">Fitness <i /> Mindset <i /> Wellbeing</p>
          <p className="nh-lead">Private personal training, partner training and small group coaching, built around your lifestyle. I bring the training to you.</p>
          <p className="nh-geo">Based in Axminster, covering East Devon and Exeter</p>
          <div className="nh-stats" aria-hidden="false">
            <p><strong>23</strong><span>Years coaching</span></p>
            <a href={site.google.url} target="_blank" rel="noopener noreferrer"><Icon name="star" size={20} /><strong>{site.google.rating}</strong><span>from {site.google.count} Google reviews</span></a>
          </div>
          <div className="nh-cta">
            <Link className="x-btn x-btn-call" href="/book" data-magnetic>Book a free consultation <Icon name="arrow" size={18} /></Link>
            <p className="nh-sub"><a href={site.google.url} target="_blank" rel="noopener noreferrer"><Icon name="star" size={18} /> {site.google.rating} from {site.google.count} Google reviews</a></p>
            <p className="nh-plans-line"><Link href="/packages">Plans from {money(pricing.one.plans[2].monthly)} a month <Icon name="arrow" size={16} /></Link></p>
          </div>
        </div>
        <ul className="nh-assure">{assure.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="nh-plans">
          <p className="nh-plans-h"><b>Private 1-to-1 plans</b><Link href="/packages">See all plans<span className="nh-more"> and partner prices</span></Link></p>
          <ul>
            {programmes.map((p, i) => {
              const pl = pricing.one.plans[i];
              return (
                <li key={p.name} data-n={i}>
                  <Link href="/packages">
                    {i === 1 && <em>Most popular</em>}
                    <b>{p.name} {p.num}</b>
                    <span>{p.term}</span>
                    <strong>{money(pl.monthly)}<small>{p.months === 1 ? "" : "/mo"}</small></strong>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="nh-form nh-ethos">
          <p className="nh-ethos-h">My philosophy</p>
          <ul>
            {ethos.map(([t, d], i) => (
              <li key={t}><em>{String(i + 1).padStart(2, "0")}</em><b>{t}</b><span>{d}</span></li>
            ))}
          </ul>
          <p className="nh-goals">{goals.map((g) => <span key={g}>{g}</span>)}</p>
        </div>
      </div>
    </HeroFx>
  );
}
