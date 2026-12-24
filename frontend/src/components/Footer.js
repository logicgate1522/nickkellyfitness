import Link from "next/link";
import { cacheLife } from "next/cache";
import { regions, towns, areaPath } from "@/lib/areas";
import { primaryNav, site } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import Logo from "./Logo";

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="footer ft">
      <div className="wrap">
        <div className="ft-cta">
          <p className="ft-title">Your next rep <em>starts here.</em></p>
          <div className="ft-actions">
            <EnquireButton className="ft-act ft-book"><span><small>Free 15 minutes</small>Book a consultation</span></EnquireButton>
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
            <Link href="/blog">Blog</Link>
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
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <Link href="/contact">Contact page</Link>
          </div>
        </div>
        <div className="ft-mega" aria-hidden="true">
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
