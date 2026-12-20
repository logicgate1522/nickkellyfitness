import Link from "next/link";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Ask from "@/components/programmes/Ask";
import Prices from "@/components/programmes/Prices";
import Climb from "@/components/programmes/Climb";
import Route from "@/components/programmes/Route";
import Stage from "@/components/programmes/Stage";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { faqs } from "@/lib/content";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";
import { waLink, waMessages } from "@/lib/site";

const description = "Awaken 30, Evolve 60 and Transform 90: structured coaching programmes for over-40s, in person or online. Talk to Nick about which fits you.";

export const metadata = pageMeta({ title: "Personal Training Packages & Prices", description, path: "/packages" });

const questions = [faqs[0], faqs[7], faqs[4], faqs[8]];

export default function ProgrammesPage() {
  return (
    <div className="pg">
      <JsonLd data={breadcrumbSchema([["Programmes", "/packages"]])} />
      <JsonLd data={serviceSchema("Coaching programmes", description, "/packages")} />

      <section className="pg-hero">
        <div className="wrap pg-two">
          <div>
            <nav className="pg-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Programmes</span></nav>
            <p className="pg-kicker">Coaching programmes · 30 · 60 · 90 days</p>
            <h1>Personal training <em>packages and prices.</em></h1>
            <p className="pg-lead">Three programmes, one principle: a clear plan, honest accountability and progress that lasts.</p>
            <div className="pg-actions">
              <EnquireButton className="pg-btn">Discuss the right programme <Icon name="arrow" size={18} /></EnquireButton>
              <a className="pg-ghost" href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
            </div>
          </div>
          <Climb />
        </div>
      </section>

      <section className="pg-sec pg-first" aria-labelledby="pg-pick-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">Choose with guidance</p><h2 id="pg-pick-h">30, 60 or <em>90 days.</em></h2><p>You don&apos;t need to decide now. We&apos;ll work out the right fit on your free call.</p></div>
          <Stage />
        </div>
      </section>

      <section className="pg-sec pg-cost" id="prices" aria-labelledby="pg-cost-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">Packages and pricing</p><h2 id="pg-cost-h">Clear prices, <em>no surprises.</em></h2><p>In-person packages at your home, with all equipment brought to you.</p></div>
          <Prices />
        </div>
      </section>

      <section className="pg-sec pg-steps" aria-labelledby="pg-steps-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">How to get started</p><h2 id="pg-steps-h">Four calm, <em>simple steps.</em></h2><p>A flexible, effective approach to help you build strength, improve your health and feel better every day.</p></div>
          <Route />
          <div className="pg-actions pg-mid"><EnquireButton className="pg-btn">Start with a free call <Icon name="arrow" size={18} /></EnquireButton></div>
        </div>
      </section>

      <section className="pg-sec pg-talk" aria-labelledby="pg-q-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">Questions</p><h2 id="pg-q-h">Before you <em>choose.</em></h2></div>
          <Ask items={questions} />
        </div>
      </section>
      <SectionStack root=".pg" smallOnly />
    </div>
  );
}
