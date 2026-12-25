import Link from "next/link";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Included from "@/components/programmes/Included";
import Climb from "@/components/programmes/Climb";
import Route from "@/components/programmes/Route";
import Stage from "@/components/programmes/Stage";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { faqs } from "@/lib/content";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/seo";


const description = "Awaken 30, Build 60 and Transform 90: structured home personal training programmes for over-40s, where Nick comes to you, or online. Talk to Nick about which fits you.";

export const metadata = pageMeta({ title: "Home Personal Training Programmes", description, path: "/packages" });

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
            <h1>Home personal training <em>programmes.</em></h1>
            <p className="pg-lead">Three programmes, one principle: a clear plan, honest accountability and progress that lasts.</p>
            <div className="pg-actions">
              <EnquireButton className="pg-btn">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </div>
          <Climb />
        </div>
      </section>

      <section className="pg-sec pg-first pg-inc" id="included" aria-labelledby="pg-inc-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">What&apos;s included</p><h2 id="pg-inc-h">Awaken 30, Build 60, <em>Transform 90.</em></h2><p>Three ways to work with Nick at home. Choose the length that fits where you are.</p></div>
          <Included />
        </div>
      </section>

      <section className="pg-sec" aria-labelledby="pg-pick-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">Choose with guidance</p><h2 id="pg-pick-h">30, 60 or <em>90 days.</em></h2><p>You don&apos;t need to decide now. We&apos;ll work out the right fit on your free call.</p></div>
          <Stage />
        </div>
      </section>

      <section className="pg-sec pg-steps" aria-labelledby="pg-steps-h">
        <div className="wrap">
          <div className="pg-head"><p className="pg-kicker">How to get started</p><h2 id="pg-steps-h">Four calm, <em>simple steps.</em></h2><p>A flexible, effective approach to help you build strength, improve your health and feel better every day.</p></div>
          <Route />
          <div className="pg-actions pg-mid"><EnquireButton className="pg-btn">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton></div>
        </div>
      </section>

      <section className="jn-sec jn-ask" aria-labelledby="pg-q-h">
        <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
        <div className="wrap">
          <div className="jn-head"><h2 id="pg-q-h">Quick <em>answers.</em></h2><p>The things people ask before they start.</p></div>
          <Ask items={questions} />
        </div>
      </section>
      <SectionStack root=".pg" settle round flow />
    </div>
  );
}
