import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import BookVisual from "./BookVisual";
import Ask from "../journey/Ask";
import Chapter from "../journey/Chapter";
import { places, areaPath } from "@/lib/areas";
import { miles } from "@/lib/geo";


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
      <EnquireButton className="x-btn x-btn-primary" train="home" town={town} service={`Home personal training in ${town}`}>Arrange a free consultation <Icon name="arrow" size={18} /></EnquireButton>
    </div>
  );
}

// The town's own words beside the enquiry form. Calm on purpose: this is where people type.
export function Book({ town, photo, position, bridge }) {
  const { name } = town;
  return (
    <section className="ar-sec ar-book" id="enquire" aria-labelledby="ar-book-h">
      <BookVisual
        photo={photo}
        position={position}
        name={name}
        head={<Head mid id="ar-book-h" kicker={`Training in and around ${name}`} title={<>Coaching that fits <em>your week.</em></>}>{town.angle}</Head>}
        wizard={{ train: "home", town: name, service: `Home personal training in ${name}` }}
      />
    </section>
  );
}

export const shots = { axminster: "/photos/client-window.jpg", honiton: "/photos/client-garden-floor.jpg", sidmouth: "/photos/coast-look.jpg", "lyme-regis": "/photos/coast-press.jpg", seaton: "/photos/coast-bands.jpg", colyton: "/photos/kit-garden.jpg", charmouth: "/photos/coast-rack.jpg", "ottery-st-mary": "/photos/partner-plank.jpg", "budleigh-salterton": "/photos/coast-lift.jpg" };

export function Around({ slug, name, neighbours, faqs, bridge, fx, hideNear = false }) {
  const here = places.find((p) => p.slug === slug);
  return (
    <>
      <section className="jn-sec jn-ask ar-faq" aria-labelledby="ar-faq-h">
        <Chapter icon={<Icon name="chat" size={16} />}>Common questions</Chapter>
        <div className="wrap">
          <div className="jn-head"><h2 id="ar-faq-h">Quick <em>answers.</em></h2><p>The things people ask before they start.</p></div>
          <Ask items={faqs} />
        </div>
      </section>
      {!hideNear && <section className="ar-sec ar-near" aria-labelledby="ar-near-h">
        <div className="wrap">
          <Head id="ar-near-h" kicker="Nearby towns" title={<>Just up <em>the road.</em></>} />
          <ul className="ar-cards" data-fx={fx}>
            {neighbours.map((n, i) => (
              <li key={n.slug} data-a="up" style={{ "--i": i }}>
                <Link href={areaPath(n.slug)}>
                  <Image src={shots[n.slug] ?? "/photos/kit-coast.jpg"} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" />
                  <span><small>About {Math.max(1, Math.round(miles(here, n)))} miles</small><b>Home personal trainer {n.name}</b></span>
                  <i aria-hidden="true"><Icon name="arrow" size={18} /></i>
                </Link>
              </li>
            ))}
          </ul>
          <p className="ar-all"><Link className="x-link" href="/areas">All areas covered <Icon name="arrow" size={16} /></Link></p>
        </div>
      </section>}
    </>
  );
}
