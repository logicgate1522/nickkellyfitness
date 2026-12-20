"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { site, waLink, waMessages } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Logo from "./Logo";

const nav = [
  { href: "/", label: "Home" },
  { href: "/private-personal-training", label: "Coaching", items: [["/private-personal-training", "Private personal training"], ["/online-personal-training", "Online coaching"], ["/packages", "Coaching programmes"]] },
  { href: "/areas", label: "Areas Covered", items: [["/areas", "All areas"], ["/personal-trainer-axminster", "Axminster"], ["/personal-trainer-honiton", "Honiton"], ["/personal-trainer-lyme-regis", "Lyme Regis"], ["/personal-trainer-sidmouth", "Sidmouth"]] },
  { href: "/about-nick", label: "About Nick" },
  { href: "/client-stories", label: "Stories" },
  { href: "/blog", label: "Resources" },
];

const isActive = (pathname, item) =>
  item.href === "/" ? pathname === "/" : (item.items?.map(([href]) => href) ?? [item.href]).some((href) => pathname.startsWith(href)) || (item.href === "/areas" && pathname.startsWith("/personal-trainer-"));

function DesktopLinks({ pathname = "" }) {
  const blur = () => document.activeElement?.blur();
  return nav.map((item) => (
    <div className="nav-item" key={item.label}>
      <Link href={item.href} onClick={blur} aria-current={isActive(pathname, item) ? "page" : undefined}>
        {item.label}
        {item.items && <Icon name="chevron" size={14} />}
      </Link>
      {item.items && (
        <ul className="nav-drop">
          {item.items.map(([href, label]) => <li key={href}><Link href={href} onClick={blur}>{label}</Link></li>)}
        </ul>
      )}
    </div>
  ));
}

function MobileLinks({ pathname = "", onClick }) {
  return nav.map((item, i) => (
    <Link key={item.label} href={item.href} onClick={onClick} style={{ "--i": i }} aria-current={isActive(pathname, item) ? "page" : undefined}>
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
        <Link href="/" aria-label={`${site.name} home`} onClick={close}><Logo /></Link>
        <nav className="nav-desktop" aria-label="Main">
          <Suspense fallback={<DesktopLinks />}><ActiveDesktop /></Suspense>
        </nav>
        <div className="header-actions">
          <a className="header-wa" href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Nick on WhatsApp"><Icon name="chat" size={18} /><span>WhatsApp</span></a>
          <EnquireButton className="btn btn-primary btn-sm header-cta">Book a Consultation <Icon name="arrow" size={16} /></EnquireButton>
          <button type="button" className="burger" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-menu" inert={!open}>
        <nav aria-label="Mobile">
          <Suspense fallback={<MobileLinks onClick={close} />}><ActiveMobile onClick={close} /></Suspense>
          <div className="mobile-minor">
            {[["/private-personal-training", "Private training"], ["/online-personal-training", "Online coaching"], ["/packages", "Programmes"], ["/faqs", "FAQs"], ["/contact", "Contact"]].map(([href, label]) => (
              <Link key={href} href={href} onClick={close}>{label}</Link>
            ))}
          </div>
        </nav>
        <EnquireButton className="btn btn-primary btn-block" onClick={close}>Book a free consultation</EnquireButton>
      </div>
    </header>
  );
}
