import Link from "next/link";
import { cacheLife } from "next/cache";
import { regions, towns, areaPath } from "@/lib/areas";
import { primaryNav, site, waLink, waMessages } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Logo from "./Logo";

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

// A runner for the track along the top of the footer. Each limb swings from the hip or shoulder.
const Runner = () => (
  <svg className="ft-runner" viewBox="0 0 60 60">
    <circle cx="36" cy="10" r="7" />
    <path d="M33 19L27 36" />
    <path className="ft-leg" d="M27 36l5 11-3 11" />
    <path className="ft-leg ft-b" d="M27 36l5 11-3 11" />
    <path className="ft-arm" d="M32 22l6 9 8-2" />
    <path className="ft-arm ft-b" d="M32 22l6 9 8-2" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer ft">
      <div className="ft-track" aria-hidden="true">
        <span className="ft-run"><Runner /></span>
        <span className="ft-flag" />
      </div>
      <div className="wrap">
        <div className="ft-cta">
          <p className="ft-title">Your next rep <em>starts here.</em></p>
          <div className="ft-actions">
            <a href={site.phoneHref} className="ft-act"><i><Icon name="phone" size={24} /></i><span><small>Call Nick</small>{site.phoneDisplay}</span></a>
            <a href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer" className="ft-act"><i><Icon name="chat" size={24} /></i><span><small>Message</small>WhatsApp</span></a>
            <EnquireButton className="ft-act ft-book"><i><Icon name="calendar" size={24} /></i><span><small>Free 15 minutes</small>Book a consultation</span></EnquireButton>
          </div>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p className="footer-tag">{site.tagline}</p>
            <p>Private personal training from Axminster, and online coaching wherever you are.</p>
          </div>
          <nav aria-label="Coaching">
            <h2>Coaching</h2>
            {primaryNav.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
            <Link href="/client-stories">Client stories</Link>
            <Link href="/blog">Knowledge hub</Link>
            <Link href="/equipment">Equipment</Link>
            <Link href="/faqs">FAQs</Link>
          </nav>
          <nav aria-label="Popular areas">
            <h2>Areas</h2>
            {Object.entries(towns).filter(([, t]) => t.tier === 1).map(([slug, t]) => (
              <Link key={slug} href={areaPath(slug)}>{t.name}</Link>
            ))}
            {Object.entries(regions).map(([slug, r]) => <Link key={slug} href={areaPath(slug)}>{r.name}</Link>)}
          </nav>
          <div>
            <h2>Contact</h2>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <a href={waLink(waMessages.default)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <Link href="/contact">Contact page</Link>
          </div>
        </div>
        <div className="ft-mega" aria-hidden="true">
          <svg viewBox="0 0 600 40" className="ft-bar">
            <path d="M40 20h520" />
            {[[62, 36], [78, 26], [522, 36], [538, 26]].map(([x, h]) => <rect key={x} x={x - 6} y={20 - h / 2} width="12" height={h} rx="4" />)}
          </svg>
          <p>NICK KELLY</p>
        </div>
        <div className="footer-bottom">
          <span>© <Year /> {site.name}</span>
          <span>Axminster, Devon</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
