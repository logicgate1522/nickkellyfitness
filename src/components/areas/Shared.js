import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import Wizard from "../Wizard";
import { FaqList } from "../sections";
import { services } from "@/lib/content";
import { places, areaPath } from "@/lib/areas";
import { miles } from "@/lib/geo";
import { waLink, waMessages } from "@/lib/site";

export function Crumbs({ items }) {
  return (
    <nav className="ar-crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {items.map(([name, href], i) => <li key={href}>{i === items.length - 1 ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}</li>)}
      </ol>
    </nav>
  );
}

export function Head({ kicker, title, children, mid, id }) {
  return (
    <div className={`ar-head${mid ? " ar-mid" : ""}`} data-a="up">
      <p className="ar-kicker">{kicker}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className="ar-sub">{children}</p>}
    </div>
  );
}

export function HeroActions({ town, ghost = "x-btn-outline" }) {
  return (
    <div className="ar-actions">
      <EnquireButton className="x-btn x-btn-primary" train="home" town={town} service={`Personal training in ${town}`}>Arrange a free consultation <Icon name="arrow" size={18} /></EnquireButton>
      <a className={`x-btn ${ghost}`} href={waLink(waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
    </div>
  );
}

// The town's own words beside the enquiry form. Calm on purpose: this is where people type.
export function Book({ town, photo, position, bridge }) {
  const { name } = town;
  return (
    <section className="ar-sec ar-book" id="enquire" aria-labelledby="ar-book-h">
      <div className="wrap ar-book-grid br-has">
        <div>
          <Head id="ar-book-h" kicker={`Training in and around ${name}`} title={<>Coaching that fits <em>your week.</em></>}>{town.angle}</Head>
          <figure className="ar-book-photo" data-a="wipe">
            <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: position }} />
          </figure>
          <ul className="ar-checks" data-a="up">
            {["23 years' coaching, including 10 in Dubai", "All equipment supplied", "Focused 45-minute private sessions", "One-to-one, partner or small group"].map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}
          </ul>
        </div>
        {bridge}
        <div className="ar-wizard" data-a="up">
          <Wizard train="home" town={name} service={`Personal training in ${name}`} />
        </div>
      </div>
    </section>
  );
}

const shots = { axminster: "/photos/client-window.jpg", honiton: "/photos/client-garden-floor.jpg", sidmouth: "/photos/coast-look.jpg", "lyme-regis": "/photos/coast-press.jpg", seaton: "/photos/coast-bands.jpg", colyton: "/photos/kit-garden.jpg", charmouth: "/photos/coast-rack.jpg", "ottery-st-mary": "/photos/partner-plank.jpg", "budleigh-salterton": "/photos/coast-lift.jpg" };

export function Around({ slug, name, neighbours, faqs, bridge, fx }) {
  const here = places.find((p) => p.slug === slug);
  return (
    <>
      <section className="ar-sec ar-faq" aria-labelledby="ar-faq-h">
        <div className="wrap ar-faq-grid br-has">
          <div>
            <Head id="ar-faq-h" kicker="Local questions" title={<>Training in <em>{name}.</em></>} />
            <div data-a="up">
              <p className="ar-label">Coaching options</p>
              <ul className="ar-pills">
                {Object.entries(services).map(([k, s]) => <li key={k}><Link href={`/${k}`}>{s.name}</Link></li>)}
                <li><Link href="/online-personal-training">Online coaching</Link></li>
              </ul>
            </div>
          </div>
          {bridge}
          <div data-a="up"><FaqList items={faqs} /></div>
        </div>
      </section>
      <section className="ar-sec ar-near" aria-labelledby="ar-near-h">
        <div className="wrap">
          <Head id="ar-near-h" kicker="Nearby towns" title={<>Just up <em>the road.</em></>} />
          <ul className="ar-cards" data-fx={fx}>
            {neighbours.map((n, i) => (
              <li key={n.slug} data-a="up" style={{ "--i": i }}>
                <Link href={areaPath(n.slug)}>
                  <Image src={shots[n.slug] ?? "/photos/kit-coast.jpg"} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" />
                  <span><small>About {Math.max(1, Math.round(miles(here, n)))} miles</small><b>Personal trainer {n.name}</b></span>
                  <i aria-hidden="true"><Icon name="arrow" size={18} /></i>
                </Link>
              </li>
            ))}
          </ul>
          <p className="ar-all"><Link className="x-link" href="/areas">All areas covered <Icon name="arrow" size={16} /></Link></p>
        </div>
      </section>
    </>
  );
}
