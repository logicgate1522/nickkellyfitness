import Image from "next/image";
import Link from "next/link";
import CountUp from "@/components/CountUp";
import { EnquireButton } from "@/components/Enquiry";
import { Barbell, Plate, Pulse, Rope } from "@/components/home/Art";
import Hero from "@/components/home/Hero";
import Play from "@/components/home/Play";
import Quote from "@/components/home/Quote";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { pageMeta } from "@/lib/seo";
import { waLink, waMessages } from "@/lib/site";
import "./home.css";

export const metadata = pageMeta({
  title: "Private Personal Trainer in East Devon | Nick Kelly Fitness",
  absolute: true,
  description: "At-home personal training for over-40s in East Devon, West Dorset and South Somerset, plus online coaching. 23 years' experience. Free consultation.",
  path: "/",
});

const stats = [
  ["trophy", [23, " Years"], "Coaching Experience"],
  ["globe", [10, " Years"], "In Dubai"],
  ["people", [40, "+"], "Specialist Focus"],
  ["pin", [null, "East Devon & Beyond"], "At-Home, Online & Hybrid"],
];

const options = [
  { img: "card-private", icon: "home", title: "Private Personal Training", text: "One-to-one coaching at your home, with all equipment provided.", href: "/private-personal-training", link: "Explore Local Training", alt: "Battle rope training in a garden, in your area" },
  { img: "card-online", icon: "screen", title: "Online Coaching", text: "Personal training, online consultations and live classes, wherever you are.", href: "/online-personal-training", link: "Explore Online Coaching", alt: "A live video coaching session on a laptop, anywhere" },
];

const coverage = [
  ["East Devon", "Axminster, Honiton, Seaton, Sidmouth, Exmouth & more"],
  ["West Dorset", "Lyme Regis, Bridport, Dorchester, Beaminster & more"],
  ["South Somerset", "Chard, Crewkerne, Ilminster, Yeovil, Taunton & more"],
  ["Exeter & Surrounding Areas"],
];

const programmes = [
  ["leaf", "Awaken", "Rebuild movement, energy and confidence.", "awaken"],
  ["layers", "Build / Evolve", "Develop strength, fitness and resilience.", "build"],
  ["bars", "Transform", "A complete lifestyle change for long-term health.", "transform"],
];

export default function Home() {
  return (
    <div className="home">
      <Hero />

      <ul className="wrap h-stats">
        {stats.map(([icon, value, label], i) => (
          <Reveal as="li" key={label} delay={i * 80} style={{ "--i": i }}>
            <span className="fx-rep">
              <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" pathLength="100" /></svg>
              <Icon name={icon} size={30} />
            </span>
            <p><strong>{value[0] && <CountUp to={value[0]} />}{value[1]}</strong>{label}</p>
          </Reveal>
        ))}
      </ul>

      <Play>
      <section className="wrap h-section h-options" id="training">
        <Reveal>
          <p className="h-eyebrow">Training options</p>
          <Barbell className="fx-side-bar" />
          <h2>Choose the Coaching That Fits Your Life</h2>
          <p>Whether you prefer the personal touch at home or the flexibility of online training, I’ll help you build strength, fitness and long-term wellbeing.</p>
        </Reveal>
        {options.map((o, i) => (
          <Reveal as="article" className="h-card" key={o.title} delay={(i + 1) * 120}>
            <div className="h-card-photo">
              <Image src={`/images/${o.img}.jpg`} alt={o.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
              {i === 0 ? <Rope className="fx-card-rope" /> : <Pulse className="fx-card-pulse" />}
            </div>
            <div className="h-card-body">
              <h3><Icon name={o.icon} size={28} /> {o.title}</h3>
              <p>{o.text}</p>
              <Link href={o.href}>{o.link} <Icon name="arrow" size={18} /></Link>
            </div>
          </Reveal>
        ))}
      </section>
      </Play>

      <Play>
      <section className="h-coverage">
        <div className="h-coverage-art">
          <Image src="/images/coast-cliffs.jpg" alt="" fill sizes="100vw" />
        </div>
        <svg className="fx-route" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
          <path className="trail" pathLength="100" d="M-20 270C140 250 190 150 330 190S520 300 640 200 800 40 1020 60" />
          <path className="runner" pathLength="100" d="M-20 270C140 250 190 150 330 190S520 300 640 200 800 40 1020 60" />
        </svg>
        <div className="wrap">
          <Reveal>
            <p className="h-eyebrow"><Icon name="pin" size={16} /> Local coverage</p>
            <h2>Serving East Devon,<br />West Dorset &amp; South Somerset</h2>
            <p>From Axminster to Exeter and surrounding communities: premium personal training within approximately 45 minutes’ drive.</p>
            <Link className="h-btn h-btn-white" href="/areas">View All Areas <Icon name="arrow" size={18} /></Link>
          </Reveal>
          <Reveal as="ul" delay={150}>
            {coverage.map(([name, places], i) => (
              <li key={name} style={{ "--i": i }}>
                <Icon name="pin" size={24} />
                <p><strong>{name}</strong>{places}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      </Play>

      <Play>
      <section className="wrap h-section h-programmes" id="programmes">
        <Reveal>
          <p className="h-eyebrow">Coaching programmes</p>
          <h2>A Structured Approach to Lasting Results</h2>
          <p>Three tailored programmes to help you build strength, improve fitness and feel your best at any stage of life.</p>
        </Reveal>
        <ul>
          {programmes.map(([icon, name, text, id], i) => (
            <Reveal as="li" key={id} delay={i * 120} style={{ "--i": i }}>
              <Link href={`/coaching-programmes#${id}`}>
                <Icon name={icon} size={38} />
                <h3>{name}</h3>
                <p>{text}</p>
                <span className="fx-load" aria-hidden="true">{[0, 1, 2].map((n) => <i key={n} data-on={n <= i} style={{ "--n": n }} />)}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
      </Play>

      <Play>
      <section className="wrap h-stories" aria-label="Client stories">
        <Reveal><Quote /></Reveal>
        <Plate className="fx-quote-plate" />
      </section>
      </Play>

      <Play>
      <section className="h-cta">
        <Pulse className="fx-cta-pulse" />
        <div className="wrap">
          <Reveal>
            <h2>Ready to Take the Next Step?</h2>
            <p>Book a free, no-obligation consultation and let’s discuss your goals, location and the best coaching option for you.</p>
          </Reveal>
          <div className="h-cta-art" aria-hidden="true">
            <Image src="/images/cta-kettlebell.jpg" alt="" fill sizes="400px" />
          </div>
          <div className="h-cta-actions">
            <EnquireButton className="h-btn">Book My Free Consultation <Icon name="arrow" size={18} /></EnquireButton>
            <a href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Or Chat with Me on WhatsApp</a>
          </div>
        </div>
      </section>
      </Play>
    </div>
  );
}
