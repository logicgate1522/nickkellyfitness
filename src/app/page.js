import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "@/components/Enquiry";
import CoverageExplorer from "@/components/CoverageExplorer";
import Hero from "@/components/home/Hero";
import NickComes from "@/components/home/NickComes";
import Play from "@/components/home/Play";
import ProgrammePicker from "@/components/home/ProgrammePicker";
import QuickAnswers from "@/components/home/QuickAnswers";
import QuizTap from "@/components/home/QuizTap";
import Services from "@/components/home/Services";
import StepsFilm from "@/components/home/StepsFilm";
import StickyStart from "@/components/home/StickyStart";
import Voices from "@/components/home/Voices";
import Icon from "@/components/Icon";
import HomeFx from "@/components/motion/HomeFx";
import Sequence from "@/components/motion/Sequence";
import VideoLoop from "@/components/motion/VideoLoop";
import { JsonLd } from "@/components/sections";
import { places } from "@/lib/areas";
import { articles, faqs } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { waLink, waMessages } from "@/lib/site";

export const metadata = pageMeta({
  title: "Private Personal Trainer in East Devon | Nick Kelly Fitness",
  absolute: true,
  description: "At-home personal training for over-40s in East Devon, West Dorset and South Somerset, plus online coaching. 23 years' experience. Free consultation.",
  path: "/",
});

const reel = [
  [{ train: "home", feeling: "returning" }, "/photos/client-window.jpg", "At home", "Your living room is the gym."],
  [{ train: "home", feeling: "stuck" }, "/photos/client-garden-floor.jpg", "In the garden", "Fresh air, your own space."],
  [{ service: "Partner training" }, "/photos/partner-medball.jpg", "With a partner", "Stronger together."],
  [{ service: "Small private group" }, "/photos/group-lunges.jpg", "Small group", "Three or four of you."],
  [{ train: "home", feeling: "later" }, "/photos/coast-bands.jpg", "By the coast", "Places you love."],
  [{ train: "home", feeling: "accountable" }, "/photos/nick-courtyard.jpg", "One-to-one", "Every rep coached."],
];
const crossed = ["Gym membership", "The commute", "Crowded floors", "Being watched"];
const hubPhoto = { "Healthy ageing": "/photos/client-mobility.jpg", "Training advice": "/photos/kit-garden.jpg", "Choosing a coach": "/photos/nick-client-portrait.jpg", "Private training": "/photos/nick-courtyard.jpg", "Mindset & wellbeing": "/photos/coast-look.jpg", "Online coaching": "/media/talk.jpg", "Nick's story": "/images/nick-real.jpg" };
const hub = articles.slice(0, 6);

function ReelCards({ hidden }) {
  return (
    <ul className="reel-set" inert={hidden || undefined} aria-hidden={hidden || undefined}>
      {reel.map(([preset, img, title, line], i) => (
        <li key={title}>
          <QuizTap preset={preset} className="reel-card" label={`Book: ${title}`}>
            <Image src={img} alt="" fill sizes="(max-width: 900px) 72vw, 360px" />
            <span className="reel-body"><em>{String(i + 1).padStart(2, "0")}</em><strong>{title}</strong><span>{line}</span></span>
            <span className="reel-go" aria-hidden="true"><Icon name="arrow" size={18} /></span>
          </QuizTap>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <HomeFx className="home">
      <JsonLd data={faqSchema(faqs.slice(0, 6))} />
      <Hero />

      <section className="sc sc-sf" aria-label="How it works"><StepsFilm /></section>

      <Play>
        <NickComes />
      </Play>

      <section className="sc sc-reel">
        <div className="wrap"><h2>Your home. Your garden. The coast.</h2></div>
        <div className="reel-view">
          <div className="reel-track"><ReelCards /><ReelCards hidden /></div>
        </div>
      </section>

      <section className="sc sc-svc">
        <div className="wrap">
          <div className="sc-head"><h2>Choose <em>how</em> you want to train.</h2></div>
          <Services />
        </div>
      </section>

      <section className="sc sc-map" aria-label="Areas covered"><CoverageExplorer layout="band" theme="night" /></section>

      <section className="sc sc-voices" aria-label="Client reviews"><Voices /></section>

      <section className="sc sc-dark pg">
        <div className="wrap pg-grid">
          <div className="pg-visual"><div className="pg-glow" aria-hidden="true" /><Sequence name="band" count={48} ratio={1.5049} from={11} to={21} fps={9} label="Nick Kelly coaching a resistance band pull" /></div>
          <div>
            <h2>Start with 30, 60 or 90 days.</h2>
            <ProgrammePicker />
          </div>
        </div>
      </section>

      <section className="sc sc-qa">
        <div className="wrap">
          <div className="sc-head"><h2>Quick answers.</h2></div>
          <QuickAnswers items={faqs.slice(0, 6)} />
        </div>
      </section>

      <section className="sc-band">
        <div className="wrap sc-band-head"><h2>Advice for fitness after 40.</h2><Link className="x-link" href="/blog">All articles <Icon name="arrow" size={16} /></Link></div>
        <div className="hub-view">
          <div className="hub-track">
            {[false, true].map((hidden) => (
              <ul key={String(hidden)} className="hub-set" inert={hidden || undefined} aria-hidden={hidden || undefined}>
                {hub.map((a) => (
                  <li key={a.slug}><Link href={`/blog/${a.slug}`}><span className="hub-ph"><Image src={hubPhoto[a.category] ?? "/photos/kit-garden.jpg"} alt="" fill sizes="320px" /></span><span className="hub-b"><span className="x-pill x-pill-soft">{a.category}</span><h3>{a.title}</h3></span></Link></li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="sc sc-dark fin">
        <VideoLoop name="talk" className="fin-video" />
        <div className="wrap fin-grid">
          <div>
            <h2>Your strongest years are still ahead.</h2>
            <p>Free 15-minute consultation. No obligation.</p>
            <Image className="fin-cut" src="/media/nick-cutout.webp" alt="" width={600} height={632} sizes="320px" />
          </div>
          <div className="fin-tiles" data-stagger>
            {[["home", "Train at my home", "Private, partner or small group", { train: "home" }], ["screen", "Train online", "Live, from anywhere", { train: "online" }], ["chat", "Just have a chat", "15 minutes, free", { train: "unsure" }]].map(([icon, t, d, preset]) => (
              <QuizTap key={t} preset={preset} className="fin-tile"><span className="fin-ico"><Icon name={icon} size={24} /></span><span><strong>{t}</strong><small>{d}</small></span><Icon name="arrow" size={20} /></QuizTap>
            ))}
          </div>
        </div>
      </section>
      <StickyStart />
    </HomeFx>
  );
}
