import Link from "next/link";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Choose from "@/components/online/Choose";
import Ask from "@/components/journey/Ask";
import Chapter from "@/components/journey/Chapter";
import Journey from "@/components/online/Journey";
import LiveNick from "@/components/online/LiveNick";
import Room from "@/components/online/Room";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import { breadcrumbSchema, faqSchema, pageMeta, serviceSchema } from "@/lib/seo";


const description = "Online personal training for over-40s with Nick Kelly: live one-to-one sessions, personalised programmes and weekly check-ins, wherever you are.";

export const metadata = pageMeta({ title: "Online Personal Trainer for Over 40s", description, path: "/online-personal-training" });

const faqs = [
  { q: "What do I need to train online?", a: "A phone, tablet or laptop with a camera, a little space and whatever equipment you have. We'll plan around it, including none." },
  { q: "I'm not confident with technology.", a: "That's common. We'll set it up together before your first session." },
  { q: "I live abroad or in a different time zone.", a: "Get in touch with your location and preferred times, and we'll see what works." },
  { q: "Are online classes running now?", a: "Not yet announced. Register your interest and you'll be told when dates are confirmed." },
];

const words = ["Online", "personal", "training,"];

export default function Online() {
  return (
    <div className="on">
      <JsonLd data={breadcrumbSchema([["Online coaching", "/online-personal-training"]])} />
      <JsonLd data={serviceSchema("Online personal training", description, "/online-personal-training", "Worldwide")} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="on-hero on-hero-live">
        <LiveNick />
        <div className="wrap on-hero-grid">
          <div>
            <nav className="on-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <span aria-current="page">Online coaching</span></nav>
            <p className="on-kicker">Online personal coaching</p>
            <h1>{words.map((w, i) => <span key={w} className="on-word" style={{ "--i": i }}>{w} </span>)}<em className="on-word" style={{ "--i": 3 }}>wherever you are.</em></h1>
            <p className="on-lead">Personalised fitness, strength and wellbeing support with Nick Kelly, from the comfort of your own home. No geographical restrictions on enquiries.</p>
            <div className="on-actions">
              <EnquireButton train="online">Request an online consultation <Icon name="arrow" /></EnquireButton>
            </div>
          </div>
        </div>
      </section>

      <section className="on-sec on-soft pw-choose" aria-labelledby="on-services-h">
        <div className="wrap">
          <div className="on-head"><p className="on-kicker">What&apos;s available</p><h2 id="on-services-h">Choose the support that <em>suits you.</em></h2>
            <p>Find the line that sounds like you. Not sure? Start with the free call.</p>
          </div>
          <Choose />
        </div>
      </section>

      <Room />

      <section className="on-sec pg2-sec" aria-labelledby="on-how-h">
        <div className="wrap">
          <Journey />
        </div>
      </section>

      <section className="jn-sec jn-ask" aria-labelledby="on-faq-h">
        <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
        <div className="wrap">
          <div className="jn-head"><h2 id="on-faq-h">Quick <em>answers.</em></h2><p>The things people ask before they start.</p></div>
          <Ask items={faqs} />
        </div>
      </section>
      <SectionStack root=".on" smallOnly settle round />
    </div>
  );
}
