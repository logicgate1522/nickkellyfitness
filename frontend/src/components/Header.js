"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { areaPath, places, regions, towns, villagesNear } from "@/lib/areas";
import { site } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Logo from "./Logo";

// Already on the page you clicked: glide back to the very top instead of doing nothing.
const toTop = (e, href) => {
  if (href !== window.location.pathname || e.metaKey || e.ctrlKey || e.shiftKey) return false;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  return true;
};

const nav = [
  { href: "/", label: "Home" },
  { href: "/private-personal-training", label: "Coaching", items: [["/private-personal-training", "Home personal training"], ["/online-personal-training", "Online coaching"], ["/packages", "Coaching programmes"]] },
  { href: "/areas", label: "Areas Covered", mega: true },
  { href: "/about-nick", label: "About Nick" },
  { href: "/client-stories", label: "Stories" },
  { href: "/blog", label: "Blog" },
];

const isActive = (pathname, item) =>
  item.href === "/" ? pathname === "/" : (item.items?.map(([href]) => href) ?? [item.href]).some((href) => pathname.startsWith(href)) || (item.href === "/areas" && pathname.startsWith("/personal-trainer-"));

// Every town with its own page, grouped by county, with the villages around each one. Nick's four
// most-asked-for towns lead, then the rest in alphabetical order.
const lead = ["axminster", "honiton", "sidmouth", "lyme-regis", "bridport", "chard"];
const countyOf = (region) => (region === "exeter" ? "east-devon" : region);
const counties = Object.keys(regions).map((id) => ({
  id,
  name: regions[id].name,
  towns: places
    .filter((p) => towns[p.slug] && countyOf(p.region) === id)
    .sort((a, b) => (lead.indexOf(a.slug) + 1 || 99) - (lead.indexOf(b.slug) + 1 || 99) || a.name.localeCompare(b.name))
    .map((t) => ({ ...t, villages: villagesNear(t.slug) })),
}));

const countyPhoto = { "east-devon": "/images/coast-cliffs.jpg", "west-dorset": "/images/kettlebell-beach.jpg", "south-somerset": "/images/coaching-squat.jpg" };
const allTowns = counties.flatMap((c) => c.towns.map((t) => ({ ...t, county: c.name, countyId: c.id })));

// County (heading) > main town (subheading, links to its page) > the villages around it. Everything is
// visible at once, so there is nothing to hover. A search box filters the lists.
function AreaMenu({ onNavigate, mobile = false }) {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const hit = (t) => !term || t.name.toLowerCase().includes(term) || t.villages.some((v) => v.name.toLowerCase().includes(term));
  const shown = allTowns.filter(hit);
  if (mobile) {
    return (
      <div className="am am-m">
        {counties.map((c) => (
          <details key={c.id} className="am-county">
            <summary>{c.name}<small>{c.towns.length} towns</small><Icon name="chevron" size={16} /></summary>
            <ul>
              {c.towns.map((x) => <li key={x.slug}><Link href={areaPath(x.slug)} onClick={onNavigate}>{x.name}</Link></li>)}
            </ul>
            <Link className="am-all" href={`/areas/${c.id}`} onClick={onNavigate}>All of {c.name}<Icon name="arrow" size={14} /></Link>
          </details>
        ))}
      </div>
    );
  }
  return (
    <div className="am">
      <div className="am-left">
        <label className="am-search">
          <Icon name="pin" size={18} />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find your town or village" aria-label="Find your town or village" autoComplete="off" />
        </label>
        {term && shown.length === 0 && <p className="am-none">Not listed? <Link href="/areas" onClick={onNavigate}>Check your postcode</Link>, or train online from anywhere.</p>}
        <div className="am-lists">
          {counties.map((c) => {
            const list = c.towns.filter(hit);
            if (!list.length) return null;
            return (
              <section key={c.id} className="am-list">
                <h3><Link href={`/areas/${c.id}`} onClick={onNavigate}>{c.name}</Link></h3>
                <ul>
                  {list.map((x) => (
                    <li key={x.slug}>
                      <Link className="am-town" href={areaPath(x.slug)} onClick={onNavigate}>{x.name}<Icon name="arrow" size={14} /></Link>
                      {x.villages.length > 0 && (
                        <span className="am-sub">{x.villages.map((v) => <Link key={v.slug} href={areaPath(v.slug)} onClick={onNavigate}>{v.name}</Link>)}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <p className="am-foot"><span>{allTowns.length} towns and {places.length - allTowns.length} villages covered.</span><Link href="/areas" onClick={onNavigate}>See the full map <Icon name="arrow" size={14} /></Link></p>
    </div>
  );
}

function DesktopLinks({ pathname = "" }) {
  const blur = () => document.activeElement?.blur();
  return nav.map((item) => (
    <div className="nav-item" key={item.label}>
      <Link href={item.href} onClick={(e) => { toTop(e, item.href); blur(); }} aria-current={isActive(pathname, item) ? "page" : undefined}>
        {item.label}
        {(item.items || item.mega) && <Icon name="chevron" size={14} />}
      </Link>
      {item.mega && <div className="nav-drop nav-mega"><AreaMenu onNavigate={blur} /></div>}
      {item.items && (
        <ul className="nav-drop">
          {item.items.map(([href, label]) => <li key={href}><Link href={href} onClick={blur}>{label}</Link></li>)}
        </ul>
      )}
    </div>
  ));
}

function MobileLinks({ pathname = "", onClick }) {
  return nav.map((item, i) => item.mega ? (
    <details key={item.label} className="mm-areas" style={{ "--i": i }}>
      <summary aria-current={isActive(pathname, item) ? "page" : undefined}>{item.label}<Icon name="chevron" size={18} /></summary>
      <AreaMenu onNavigate={onClick} mobile />
    </details>
  ) : item.items ? (
    <details key={item.label} className="mm-areas mm-sub" style={{ "--i": i }}>
      <summary aria-current={isActive(pathname, item) ? "page" : undefined}>{item.label}<Icon name="chevron" size={18} /></summary>
      <ul className="mm-sublist">
        <li><Link href={item.href} onClick={onClick}>{item.label} overview</Link></li>
        {item.items.map(([href, label]) => <li key={href}><Link href={href} onClick={onClick}>{label}</Link></li>)}
      </ul>
    </details>
  ) : (
    <Link key={item.label} href={item.href} onClick={(e) => { toTop(e, item.href); onClick?.(e); }} style={{ "--i": i }} aria-current={isActive(pathname, item) ? "page" : undefined}>
      {item.label}
    </Link>
  ));
}

function ActiveDesktop() {
  return <DesktopLinks pathname={usePathname()} />;
}

function ActiveMobile(props) {
  return <MobileLinks pathname={usePathname()} {...props} />;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="header" data-scrolled={scrolled} data-open={open}>
      <div className="wrap header-inner">
        <Link href="/" aria-label={`${site.name} home`} onClick={(e) => { toTop(e, "/"); close(); }}><Logo /></Link>
        <nav className="nav-desktop" aria-label="Main">
          <Suspense fallback={<DesktopLinks />}><ActiveDesktop /></Suspense>
        </nav>
        <div className="header-actions">
          <EnquireButton className="btn btn-primary btn-sm header-cta">Book a free consultation <Icon name="arrow" size={16} /></EnquireButton>
          <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label="Mobile">
          <Suspense fallback={<MobileLinks onClick={close} />}><ActiveMobile onClick={close} /></Suspense>
        </nav>
        <EnquireButton className="btn btn-primary btn-block mm-cta" onClick={close}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </header>
  );
}
