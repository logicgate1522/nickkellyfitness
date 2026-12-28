import Link from "next/link";
import { cacheLife } from "next/cache";
import { major, regions, towns, areaPath } from "@/lib/areas";
import { primaryNav, site } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import { FullLogo } from "./Logo";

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
            <EnquireButton className="ft-act ft-book"><span>Book a free consultation</span></EnquireButton>
          </div>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <FullLogo dark width={230} />
            <p>Home personal training from Axminster, and online coaching wherever you are.</p>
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
            {Object.entries(towns).filter(([slug]) => major.includes(slug)).map(([slug, t]) => (
              <Link key={slug} href={areaPath(slug)}>{t.name}</Link>
            ))}
            {Object.entries(regions).map(([slug, r]) => <Link key={slug} href={areaPath(slug)}>{r.name}</Link>)}
          </nav>
          <div>
            <h2>Contact</h2>
            {site.phone && <a href={`tel:${site.phone}`} data-track="phone_click">{site.phone.replace(/^\+44/, "0")}</a>}
            <a href={`mailto:${site.email}`} data-track="email_click">{site.email}</a>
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
