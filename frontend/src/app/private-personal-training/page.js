import SectionCta from "@/components/SectionCta";
import SectionStack from "@/components/motion/SectionStack";
import Link from "next/link";
import CoverageChecker from "@/components/CoverageChecker";
import Formats from "@/components/private/Formats";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import LoadBar from "@/components/private/LoadBar";
import PtFx from "@/components/private/PtFx";
import Kit from "@/components/private/Kit";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Reach from "@/components/private/Reach";
import HeroStage from "@/components/private/HeroStage";
import SessionClock from "@/components/private/SessionClock";
import { JsonLd } from "@/components/sections";
import { equipment, faqs, services } from "@/lib/content";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const description = "Home personal training at your home across East Devon, West Dorset and Somerset. All equipment supplied by a coach with 23 years' experience.";

export const metadata = pageMeta({ title: "Home Personal Training in East Devon", description, path: "/private-personal-training" });

const headline = ["Private", "personal", "training", "at", "your", "home."];

const photos = {
  "home-personal-training": "/photos/client-window.jpg",
  "personal-training-over-40": "/photos/client-overhead.jpg",
  "personal-training-over-50": "/photos/client-bosu.jpg",
  "strength-and-mobility": "/photos/client-mobility.jpg",
  "healthy-ageing": "/photos/client-garden-floor.jpg",
  "partner-training": "/photos/partner-medball.jpg",
  "small-group-training": "/photos/group-lunges.jpg",
  "private-circuit-classes": "/photos/group-mats.jpg",
};

// Which turn of the headline lights each card: 0 one-to-one, 1 together, 2 group.
const groups = { "partner-training": 1, "small-group-training": 2, "private-circuit-classes": 2 };
const formats = Object.entries(services).filter(([, s]) => !s.extra).map(([slug, s]) => ({ slug, name: s.name, eyebrow: s.eyebrow, lead: s.lead, img: photos[slug] ?? "/photos/kit-garden.jpg", group: groups[slug] ?? 0 }));
// The first row shows every format, so whichever turn is playing has a lit card in view.
const lead = ["home-personal-training", "partner-training", "small-group-training", "private-circuit-classes"];
formats.sort((a, b) => (lead.indexOf(a.slug) + 1 || 9) - (lead.indexOf(b.slug) + 1 || 9));

export default function PrivateTraining() {
  return (
    <PtFx>
      <JsonLd data={breadcrumbSchema([["Private training", "/private-personal-training"]])} />
      <JsonLd data={serviceSchema("Home personal training", description, "/private-personal-training")} />
      <JsonLd data={faqSchema(faqs.slice(1, 7))} />

      <div className="pt-first">
        <section className="pt-hero">
          <span className="pt-ghost" aria-hidden="true">TRAIN</span>
          <div className="wrap pt-hero-grid">
            <div>
              <nav className="pt-crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><span aria-current="page">Private training</span></li></ol></nav>
              <p className="pt-kicker">Home personal training</p>
              <h1>{headline.map((w, i) => <span key={i} style={{ "--i": i }}>{w} </span>)}</h1>
              <p className="pt-lead">Experienced, personalised coaching for the over-40s, delivered in the privacy of your own home with all equipment provided.</p>
              <div className="pt-actions">
                <EnquireButton className="x-btn x-btn-primary" train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
              </div>
              <ul className="pt-stats">
                <li><strong>23</strong> years coaching</li>
                <li><strong>45</strong> minute sessions</li>
                <li><strong>~45</strong> minutes from Axminster</li>
              </ul>
            </div>
            <HeroStage />
          </div>
        </section>
      </div>

      <SessionClock />

      <section className="pt-sec" aria-labelledby="pt-formats-h">
        <div className="wrap">
          <Formats cards={formats} />
          <SectionCta text="Not sure which format suits you? Ask me on a free call." train="home" />
        </div>
      </section>

      <section className="pt-sec pt-kit" aria-labelledby="pt-kit-h">
        <div className="wrap">
          <Kit items={equipment} />
          <SectionCta text="Everything comes with me. All you need is a little clear space." train="home" />
        </div>
      </section>

      <LoadBar />

      <section className="pt-sec pt-area" aria-labelledby="pt-area-h">
        <div className="wrap pt-area-grid">
          <div data-a="up">
            <p className="pt-kicker">Where I train</p>
            <h2 id="pt-area-h">Am I <em>in reach?</em></h2>
            <p className="pt-area-text">I&apos;m based in Axminster and cover about 45 minutes&apos; drive. Check your town in seconds.</p>
            <ul className="pt-facts">
              {[["pin", "45 min", "drive from Axminster"], ["home", "3", "counties covered"], ["home", "All kit", "brought to you"]].map(([icon, big, small]) => (
                <li key={small}><Icon name={icon} size={20} /><b>{big}</b><span>{small}</span></li>
              ))}
            </ul>
            <CoverageChecker quick={["Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Chard"]} />
            <div className="pt-area-cta">
              <EnquireButton className="x-btn x-btn-primary" train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </div>
          <div data-a="up"><Reach /></div>
        </div>
      </section>


      <section className="jn-sec jn-ask" aria-labelledby="pt-faq-h">
        <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
        <div className="wrap">
          <div className="jn-head"><h2 id="pt-faq-h">Quick <em>answers.</em></h2><p>The things people ask before they start.</p></div>
          <Ask items={faqs.slice(1, 7)} />
        </div>
      </section>
      <SectionStack root=".pt" settle />
    </PtFx>
  );
}
