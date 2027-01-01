"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { areaPath, major, places, regions, towns, villagesNear } from "@/lib/areas";
import { useCms } from "@/components/cms/useCms";
import { useVisitorFirst } from "@/lib/visitorFirst";
import { CTA } from "@/lib/cta";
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

// The site header: one shared block (R5) with the menu, the logo words and the call to action. The area menu's
// counties and towns come from the area list (lib/areas.js); its own words are the block's.
const defaults = {
  logoName: "NICK KELLY",
  logoTag: "FITNESS",
  nav: [
    { href: "/", label: "Home" },
    { href: "/private-personal-training", label: "Coaching", items: [{ href: "/private-personal-training", label: "Home personal training" }, { href: "/online-personal-training", label: "Online coaching" }, { href: "/packages", label: "Coaching programmes" }] },
    { href: "/areas", label: "Areas Covered", mega: true },
    { href: "/about-nick", label: "About Nick" },
    { href: "/client-stories", label: "Stories" },
    { href: "/blog", label: "Blog" },
  ],
  overview: "overview",
  cta: CTA,
  searchPlaceholder: "Find your town or village",
  notListed: "Not listed?",
  checkPostcode: "Check your postcode",
  orOnline: ", or train online from anywhere.",
  footNote: "The main towns are shown. I also cover the villages around each one.",
  fullMap: "See the full map",
  townsWord: "towns",
  allOf: "All of",
};

const isActive = (pathname, item) =>
  item.href === "/" ? pathname === "/" : (item.items?.map((sub) => sub.href) ?? [item.href]).some((href) => pathname.startsWith(href)) || (item.href === "/areas" && pathname.startsWith("/personal-trainer-"));

// Every town with its own page, grouped by county, with the villages around each one. My four
// most-asked-for towns lead, then the rest in alphabetical order.
const lead = ["axminster", "honiton", "sidmouth", "lyme-regis", "bridport", "chard"];
const countyOf = (region) => (region === "exeter" ? "east-devon" : region);
const counties = Object.keys(regions).map((id) => ({
  id,
  name: regions[id].name,
  towns: places
    .filter((p) => towns[p.slug] && major.includes(p.slug) && countyOf(p.region) === id)
    .sort((a, b) => (lead.indexOf(a.slug) + 1 || 99) - (lead.indexOf(b.slug) + 1 || 99) || a.name.localeCompare(b.name))
    .map((t) => ({ ...t, villages: villagesNear(t.slug) })),
}));

const countyPhoto = { "east-devon": "/images/coast-cliffs.jpg", "west-dorset": "/images/kettlebell-beach.jpg", "south-somerset": "/images/coaching-squat.jpg" };
const allTowns = counties.flatMap((c) => c.towns.map((t) => ({ ...t, county: c.name, countyId: c.id })));

// County (heading) > main town (subheading, links to its page) > the villages around it. Everything is
// visible at once, so there is nothing to hover. A search box filters the lists.
function AreaMenu({ data, onNavigate, mobile = false }) {
  const { E } = data;
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const hit = (t) => !term || t.name.toLowerCase().includes(term) || t.villages.some((v) => v.name.toLowerCase().includes(term));
  const shown = allTowns.filter(hit);
  if (mobile) {
    return (
      <div className="am am-m">
        {counties.map((c) => (
          <details key={c.id} className="am-county">
            <summary>{c.name}<small>{c.towns.length} <E.Text path="townsWord" /></small><Icon name="chevron" size={16} /></summary>
            <ul>
              {c.towns.map((x) => <li key={x.slug}><Link href={areaPath(x.slug)} onClick={onNavigate}>{x.name}</Link></li>)}
            </ul>
            <Link className="am-all" href={`/areas/${c.id}`} onClick={onNavigate}><E.Text path="allOf" /> {c.name}<Icon name="arrow" size={14} /></Link>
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
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={data.searchPlaceholder} aria-label={data.searchPlaceholder} autoComplete="off" />
        </label>
        {term && shown.length === 0 && <p className="am-none"><E.Text path="notListed" /> <Link href="/areas" onClick={onNavigate}><E.Text path="checkPostcode" /></Link><E.Text path="orOnline" /></p>}
        <div className="am-lists">
          {counties.map((c) => {
            const list = c.towns.filter(hit);
            if (!list.length) return null;
            return (
              <section key={c.id} className="am-list">
                <div className="am-h"><Link href={`/areas/${c.id}`} onClick={onNavigate}>{c.name}</Link></div>
                <ul>
                  {list.map((x) => (
                    <li key={x.slug}>
                      <Link className="am-town" href={areaPath(x.slug)} onClick={onNavigate}>{x.name}<Icon name="arrow" size={14} /></Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <p className="am-foot"><span><E.Text path="footNote" /></span><Link href="/areas" onClick={onNavigate}><E.Text path="fullMap" /> <Icon name="arrow" size={14} /></Link></p>
    </div>
  );
}

function DesktopLinks({ data, pathname = "" }) {
  const { E } = data;
  const blur = () => document.activeElement?.blur();
  return (
    <>
      {data.nav.map((item, i) => (
        <div className="nav-item" key={i}>
          <E.Item path="nav" index={i} />
          <Link href={item.href} onClick={(e) => { toTop(e, item.href); blur(); }} aria-current={isActive(pathname, item) ? "page" : undefined}>
            <E.Text path={`nav.${i}.label`} /><E.Link path={`nav.${i}.href`} />
            {(item.items || item.mega) && <Icon name="chevron" size={14} />}
          </Link>
          {item.mega && <div className="nav-drop nav-mega"><AreaMenu data={data} onNavigate={blur} /></div>}
          {item.items && (
            <ul className="nav-drop">
              {item.items.map((sub, k) => <li key={k}><E.Item path={`nav.${i}.items`} index={k} /><Link href={sub.href} onClick={blur}><E.Text path={`nav.${i}.items.${k}.label`} /><E.Link path={`nav.${i}.items.${k}.href`} /></Link></li>)}
              <E.Add path={`nav.${i}.items`} label="Add menu link" />
            </ul>
          )}
        </div>
      ))}
      <E.Add path="nav" label="Add menu item" />
    </>
  );
}

function MobileLinks({ data, pathname = "", onClick }) {
  const { E } = data;
  return data.nav.map((item, i) => item.mega ? (
    <details key={i} className="mm-areas" style={{ "--i": i }}>
      <summary aria-current={isActive(pathname, item) ? "page" : undefined}><E.Text path={`nav.${i}.label`} /><Icon name="chevron" size={18} /></summary>
      <AreaMenu data={data} onNavigate={onClick} mobile />
    </details>
  ) : item.items ? (
    <details key={i} className="mm-areas mm-sub" style={{ "--i": i }}>
      <summary aria-current={isActive(pathname, item) ? "page" : undefined}><E.Text path={`nav.${i}.label`} /><Icon name="chevron" size={18} /></summary>
      <ul className="mm-sublist">
        <li><Link href={item.href} onClick={onClick}><E.Text path={`nav.${i}.label`} /> <E.Text path="overview" /></Link></li>
        {item.items.map((sub, k) => <li key={k}><Link href={sub.href} onClick={onClick}><E.Text path={`nav.${i}.items.${k}.label`} /></Link></li>)}
      </ul>
    </details>
  ) : (
    <Link key={i} href={item.href} onClick={(e) => { toTop(e, item.href); onClick?.(e); }} style={{ "--i": i }} aria-current={isActive(pathname, item) ? "page" : undefined}>
      <E.Text path={`nav.${i}.label`} />
    </Link>
  ));
}

// These two stream in after the page (usePathname inside <Suspense>) and hydrate late: their first render is the
// visitor markup, then the live editable menu (lib/visitorFirst.jsx).
function ActiveDesktop({ data }) {
  const view = useVisitorFirst("header", defaults, { data, E: data.E });
  return <DesktopLinks data={{ ...view.data, E: view.E }} pathname={usePathname()} />;
}

function ActiveMobile({ data, ...props }) {
  const view = useVisitorFirst("header", defaults, { data, E: data.E });
  return <MobileLinks data={{ ...view.data, E: view.E }} pathname={usePathname()} {...props} />;
}

export default function Header() {
  const { data, hidden, E, editButton } = useCms("header", defaults, { label: "Site header", shared: true });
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

  if (hidden) return null;
  const copy = { ...data, E };
  return (
    <header className="header" data-scrolled={scrolled} data-open={open}>
      {editButton}
      <div className="wrap header-inner">
        <Link href="/" aria-label={site.name} onClick={(e) => { toTop(e, "/"); close(); }}><Logo name={<E.Text path="logoName" />} tag={<E.Text path="logoTag" />} /></Link>
        <nav className="nav-desktop" aria-label="Main">
          <Suspense fallback={<DesktopLinks data={copy} />}><ActiveDesktop data={copy} /></Suspense>
        </nav>
        <div className="header-actions">
          <EnquireButton className="btn btn-primary btn-sm header-cta"><E.Text path="cta" /> <Icon name="arrow" size={16} /></EnquireButton>
          <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label="Mobile">
          <Suspense fallback={<MobileLinks data={copy} onClick={close} />}><ActiveMobile data={copy} onClick={close} /></Suspense>
        </nav>
        <EnquireButton className="btn btn-primary btn-block mm-cta" onClick={close}><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </header>
  );
}
