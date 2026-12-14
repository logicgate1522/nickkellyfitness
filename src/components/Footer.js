import Link from "next/link";
import { cacheLife } from "next/cache";
import { regions, towns } from "@/lib/areas";
import { primaryNav, site, waLink, waMessages } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Logo from "./Logo";

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p className="footer-tag">{site.tagline}</p>
            <p>Private personal training from Axminster, and online coaching wherever you are.</p>
            <EnquireButton>Book a free consultation</EnquireButton>
          </div>
          <nav aria-label="Coaching">
            <h2>Coaching</h2>
            {primaryNav.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
            <Link href="/client-stories">Client stories</Link>
            <Link href="/blog">Knowledge hub</Link>
            <Link href="/faqs">FAQs</Link>
          </nav>
          <nav aria-label="Popular areas">
            <h2>Areas</h2>
            {Object.entries(towns).filter(([, t]) => t.tier === 1).map(([slug, t]) => (
              <Link key={slug} href={`/areas/${slug}`}>{t.name}</Link>
            ))}
            {Object.entries(regions).map(([slug, r]) => <Link key={slug} href={`/areas/${slug}`}>{r.name}</Link>)}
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
        <div className="footer-bottom">
          <span>© <Year /> {site.name}</span>
          <span>Axminster, Devon</span>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
