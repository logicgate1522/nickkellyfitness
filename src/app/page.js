import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "@/components/Enquiry";
import CoverageExplorer from "@/components/CoverageExplorer";
import Hero from "@/components/home/Hero";
import NickComes from "@/components/home/NickComes";
import Play from "@/components/home/Play";
import QuizTap from "@/components/home/QuizTap";
import Services from "@/components/home/Services";
import StepsFilm from "@/components/home/StepsFilm";
import StickyStart from "@/components/home/StickyStart";
import Icon from "@/components/Icon";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Plan from "@/components/journey/Plan";
import Stories from "@/components/journey/Stories";
import Summit from "@/components/journey/Summit";
import HomeFx from "@/components/motion/HomeFx";
import SectionStack from "@/components/motion/SectionStack";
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

      <div className="jn">
        <section className="jn-sec jn-stories" aria-label="Client reviews">
          <Chapter icon={<Icon name="star" size={16} />}>Client stories</Chapter>
          <div className="wrap">
          <div className="jn-head"><h2>Real people. Real <em>progress.</em></h2><p>What changed for people who train with Nick, in their own words.</p></div>
          <Stories />
          </div>
        </section>

        <section className="jn-sec jn-plan">
          <Chapter icon={<Icon name="calendar" size={16} />}>Coaching programmes</Chapter>
          <div className="wrap">
          <div className="jn-head"><h2>Start with 30, 60 or <em>90 days.</em></h2><p>Choose how long you want Nick beside you. Every programme starts with a free chat.</p></div>
          <Plan />
          </div>
        </section>

        <section className="jn-sec jn-ask">
          <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
          <div className="wrap">
          <div className="jn-head"><h2>Quick <em>answers.</em></h2><p>The things people ask before they start.</p></div>
          <Ask items={faqs.slice(0, 6)} />
          </div>
        </section>

        <section className="jn-sec jn-end">
          <VideoLoop name="talk" className="fin-video" />
          <Chapter icon={<Icon name="dumbbell" size={16} />}>Start today</Chapter>
          <div className="wrap">
          <div className="jn-head"><h2>Your strongest years are <em>still ahead.</em></h2><p>Free 15-minute consultation. No obligation.</p></div>
          <Summit />
          <p className="jn-pick">Pick where to start</p>
          <div className="fin-tiles" data-stagger>
            {[["home", "Train at my home", "Private, partner or small group", { train: "home" }], ["screen", "Train online", "Live, from anywhere", { train: "online" }], ["chat", "Just have a chat", "15 minutes, free", { train: "unsure" }]].map(([icon, t, d, preset]) => (
              <QuizTap key={t} preset={preset} className="fin-tile"><span className="fin-ico"><Icon name={icon} size={24} /></span><span><strong>{t}</strong><small>{d}</small></span><Icon name="arrow" size={20} /></QuizTap>
            ))}
          </div>
          </div>
        </section>

        <section className="jn-sec jn-band">
        <Chapter icon={<Icon name="calendar" size={16} />}>Helpful reading</Chapter>
          <div className="wrap sc-band-head"><h2>Advice for fitness after 40.</h2><Link className="jn-link" href="/blog">All articles <Icon name="arrow" size={16} /></Link></div>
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
      </div>
      <StickyStart />
      <SectionStack />
    </HomeFx>
  );
}
