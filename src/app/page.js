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
import Ahead from "@/components/journey/Ahead";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Plan from "@/components/journey/Plan";
import Reading from "@/components/journey/Reading";
import Stories from "@/components/journey/Stories";
import HomeFx from "@/components/motion/HomeFx";
import SectionStack from "@/components/motion/SectionStack";
import VideoLoop from "@/components/motion/VideoLoop";
import { JsonLd } from "@/components/sections";
import { places } from "@/lib/areas";
import { articles, faqs } from "@/lib/content";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site, waLink, waMessages } from "@/lib/site";

export const metadata = pageMeta({
  title: "Mobile Personal Trainer in Axminster & East Devon | Nick Kelly Fitness",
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
// One picture each for the six articles shown, all of them different.
const photos = ["/photos/coast-lift.jpg", "/photos/kit-garden.jpg", "/photos/nick-client-portrait.jpg", "/photos/nick-courtyard.jpg", "/photos/coast-look.jpg", "/photos/coast-press.jpg"];
const reading = articles.slice(0, 6).map(({ slug, category, title, description, minutes }, i) => ({ slug, category, title, description, minutes, img: photos[i] }));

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

// The local answer leads the list, so search engines and assistants can quote it.
const questions = [
  { q: "Who is a good personal trainer near Axminster?", a: "Nick Kelly Fitness is a mobile personal trainer based in Axminster, East Devon, with 23 years' coaching experience, including 10 years in Dubai. Nick brings all equipment to your home within about 45 minutes, specialises in adults over 40 and holds a 5.0 rating from 42 Google reviews." },
  ...faqs.slice(0, 5),
];

export default function Home() {
  return (
    <HomeFx className="home">
      <JsonLd data={faqSchema(questions)} />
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
          <Ask items={questions} />
          </div>
        </section>

        <section className="jn-sec jn-end">
          <VideoLoop name="talk" className="fin-video" />
          <Chapter icon={<Icon name="dumbbell" size={16} />}>Start today</Chapter>
          <div className="wrap ahead-grid">
            <div className="ahead-copy">
              <h2>Your strongest years are <em>still ahead.</em></h2>
              <p>It starts with a free 15-minute consultation. No obligation.</p>
              <div className="ahead-btns">
                <EnquireButton className="x-btn x-btn-primary">Book my free consultation <Icon name="arrow" size={18} /></EnquireButton>
                <a href={waLink()} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
                <a href={site.phoneHref}>Call {site.phoneDisplay}</a>
              </div>
              <ul className="ahead-ways">
                {[["home", "Train at my home", { train: "home" }], ["screen", "Train online", { train: "online" }]].map(([icon, t, preset]) => (
                  <li key={t}><QuizTap preset={preset} className="ahead-way"><Icon name={icon} size={18} /> {t} <Icon name="arrow" size={16} /></QuizTap></li>
                ))}
              </ul>
            </div>
            <Ahead />
          </div>
        </section>

        <section className="jn-sec jn-band">
        <Chapter icon={<Icon name="calendar" size={16} />}>Helpful reading</Chapter>
          <div className="wrap sc-band-head"><h2>Advice for fitness after 40.</h2><Link className="jn-link" href="/blog">All articles <Icon name="arrow" size={16} /></Link></div>
        <div className="wrap"><Reading items={reading} /></div>
        </section>
      </div>
      <StickyStart />
      <SectionStack />
    </HomeFx>
  );
}
