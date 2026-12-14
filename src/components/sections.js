import Image from "next/image";
import Link from "next/link";
import { equipment, programmes, steps } from "@/lib/content";
import { waLink, waMessages } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/seo";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Reveal from "./Reveal";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SectionHead({ eyebrow, title, children, center }) {
  return (
    <Reveal className={`section-head${center ? " center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </Reveal>
  );
}

// Shared hero for inner pages.
export function PageHero({ crumbs, eyebrow, title, lead, image = "/images/nick-coastal-training.jpg", alt = "Nick Kelly training with a resistance cable beside the sea", position, train, goal, town, service, cta = "Enquire about this", wa = "private", status }) {
  return (
    <section className="page-hero">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              {crumbs.map(([name, href], i) => (
                <li key={href}>{i === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}</li>
              ))}
            </ol>
          </nav>
          {status && <span className="status-pill">{status}</span>}
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="actions">
            <EnquireButton train={train} goal={goal} town={town} service={service}>{cta} <Icon name="arrow" /></EnquireButton>
            <a className="btn btn-ghost" href={waLink(waMessages[wa])} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> WhatsApp Nick</a>
          </div>
        </div>
        <div className="page-hero-media">
          <Image src={image} alt={alt} fill sizes="(max-width: 900px) 100vw, 45vw" loading="eager" fetchPriority="high" style={{ objectPosition: position }} />
          <span className="media-badge"><strong>23</strong> years&apos; coaching</span>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="section">
      <div className="wrap steps-grid">
        <div className="steps-intro">
          <SectionHead eyebrow="How to get started" title="Four calm, simple steps.">
            A flexible, effective approach to help you build strength, improve your health and feel better every day.
          </SectionHead>
          <Reveal><EnquireButton>Start with a free call <Icon name="arrow" /></EnquireButton></Reveal>
        </div>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <Reveal as="li" key={title}>
              <span className="step-no">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Programmes({ detailed }) {
  return (
    <div className="programmes">
      {programmes.map((p, i) => (
        <Reveal as="article" key={p.name} delay={i * 110} className={`programme${i === 1 ? " programme-featured" : ""}`} id={p.name.toLowerCase()}>
          <p className="programme-label">{p.label}</p>
          <h3>{p.name} <span>{p.days}</span></h3>
          <p>{p.line}</p>
          <ul>{p.points.map((x) => <li key={x}><Icon name="check" size={18} /> {x}</li>)}</ul>
          {detailed && <p className="programme-for"><strong>Right for you if:</strong> {p.for}</p>}
          <EnquireButton className={`btn ${i === 1 ? "btn-light" : "btn-ghost"} btn-block`} service={`${p.name} ${p.days}`}>Discuss {p.name}</EnquireButton>
        </Reveal>
      ))}
    </div>
  );
}

export function Equipment() {
  return (
    <ul className="equipment">
      {equipment.map(([name, text], i) => (
        <Reveal as="li" key={name} delay={(i % 3) * 90}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <h3>{name}</h3>
          <p>{text}</p>
        </Reveal>
      ))}
    </ul>
  );
}

export function FaqList({ items }) {
  return (
    <div className="faqs">
      {items.map((f) => (
        <details key={f.q} name="faq">
          <summary>{f.q}<Icon name="plus" /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FinalCta({ title = "Your strongest years are still ahead.", text = "A free 15-minute conversation about your goals. No obligation and no hard sell.", train, town, service, wa = "default" }) {
  return (
    <section className="final-cta">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Private consultation</p>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <div className="actions">
            <EnquireButton train={train} town={town} service={service}>Book a free consultation <Icon name="arrow" /></EnquireButton>
            <a className="btn btn-outline-light" href={waLink(waMessages[wa])} target="_blank" rel="noopener noreferrer"><Icon name="chat" /> Chat on WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
