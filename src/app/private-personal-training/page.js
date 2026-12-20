import { Answer, Credentials } from "@/components/Trust";
import SectionStack from "@/components/motion/SectionStack";
import Link from "next/link";
import CoverageChecker from "@/components/CoverageChecker";
import Formats from "@/components/private/Formats";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import LoadBar from "@/components/private/LoadBar";
import PtFx from "@/components/private/PtFx";
import Kit from "@/components/private/Kit";
import HomeAnswers from "@/components/private/HomeAnswers";
import Reach from "@/components/private/Reach";
import RoadTrip from "@/components/private/RoadTrip";
import HeroStage from "@/components/private/HeroStage";
import SessionClock from "@/components/private/SessionClock";
import { JsonLd } from "@/components/sections";
import { equipment, faqs, services } from "@/lib/content";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { site, waLink, waMessages } from "@/lib/site";

const description = "Private personal training at your home across East Devon, West Dorset and South Somerset. All equipment supplied by a coach with 23 years' experience.";

export const metadata = pageMeta({ title: "Private Personal Training in East Devon", description, path: "/private-personal-training" });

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
      <JsonLd data={serviceSchema("Private personal training", description, "/private-personal-training")} />
      <JsonLd data={faqSchema(faqs.slice(1, 7))} />

      <div className="pt-first">
        <section className="pt-hero">
          <span className="pt-ghost" aria-hidden="true">TRAIN</span>
          <div className="wrap pt-hero-grid">
            <div>
              <nav className="pt-crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><span aria-current="page">Private training</span></li></ol></nav>
              <p className="pt-kicker">Private personal training</p>
              <h1>{headline.map((w, i) => <span key={i} style={{ "--i": i }}>{w} </span>)}</h1>
              <p className="pt-lead">Experienced, personalised coaching for the over-40s, delivered in the privacy of your own home with all equipment provided.</p>
              <div className="pt-actions">
                <EnquireButton className="x-btn x-btn-primary" train="home">Request local training <Icon name="arrow" size={18} /></EnquireButton>
                <a className="x-btn x-btn-outline" href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
              </div>
              <ul className="pt-stats">
                <li><strong>23</strong> years coaching</li>
                <li><strong>45</strong> minute sessions</li>
                <li><strong>~45</strong> minutes from Axminster</li>
              </ul>
            </div>
            <HeroStage />
          </div>
          <svg className="pt-ecg" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="100" d={`M0 45${"h120l14-12 14 12h20l12 18 16-56 18 66 12-28h74".repeat(4)}`} />
          </svg>
        </section>
      </div>

      <SessionClock />

      <section className="pt-sec" aria-labelledby="pt-formats-h">
        <div className="wrap">
          <Formats cards={formats} />
        </div>
      </section>

      <section className="pt-sec pt-kit" aria-labelledby="pt-kit-h">
        <div className="wrap">
          <Kit items={equipment} />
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
              {[["pin", "45 min", "drive from Axminster"], ["home", "3", "counties covered"], ["dumbbell", "All kit", "brought to you"]].map(([icon, big, small]) => (
                <li key={small}><Icon name={icon} size={20} /><b>{big}</b><span>{small}</span></li>
              ))}
            </ul>
            <CoverageChecker quick={["Honiton", "Sidmouth", "Seaton", "Lyme Regis", "Bridport", "Chard"]} />
            <div className="pt-area-cta">
              <EnquireButton className="x-btn x-btn-primary" train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
              <a className="pt-cta-2" href={site.phoneHref}><Icon name="phone" size={18} /> Call Nick</a>
              <a className="pt-cta-2" href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
            </div>
          </div>
          <RoadTrip />
          <div data-a="up"><Reach /></div>
        </div>
      </section>

      <div className="pt-about">
      <Answer q="What is private personal training at home?">Nick Kelly comes to your home or garden in East Devon, West Dorset or South Somerset and coaches you one-to-one for 45 minutes, bringing all the equipment. Partner and small group sessions are also available.</Answer>
      <Credentials />
      </div>

      <section className="pt-sec pt-faq" aria-labelledby="pt-faq-h">
        <div className="wrap">
          <div className="pt-head pt-mid" data-a="up">
            <p className="pt-kicker">Questions</p>
            <h2 id="pt-faq-h">About training <em>at home.</em></h2>
          </div>
          <HomeAnswers items={faqs.slice(1, 7)} />
        </div>
      </section>
      <SectionStack root=".pt" smallOnly />
    </PtFx>
  );
}
