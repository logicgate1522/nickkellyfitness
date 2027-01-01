"use client";

import Link from "next/link";
import { Suspense } from "react";

import { useCms } from "@/components/cms/useCms";
import { CookieSettingsLink } from "@/components/seo/ConsentBanner";
import { areaPath, major, regions, towns } from "@/lib/areas";
import { SITE_NAME } from "@/lib/brand";
import { CTA } from "@/lib/cta";
import { useSharedBlock } from "@/lib/sharedBlock";
import { primaryNav, site } from "@/lib/site";
import FooterLead from "./FooterLead";
import { FullLogo } from "./Logo";
import StaffLogin from "./StaffLogin";

// The site footer: one shared block (R5). Column titles are styled text, not headings (R29). Phone and email
// come only from Settings → Your business (SiteSettings.contact, R27): an empty field shows nothing.
const defaults = {
  title: "Your next rep",
  titleEm: "starts here.",
  cta: CTA,
  logo: "/brand/logo-full-dark.png",
  logoAlt: "Nick Kelly Fitness: Fitness, Mindset, Wellbeing",
  brandText: "Home personal training from Axminster, and online coaching wherever you are.",
  coachingTitle: "Coaching",
  coaching: [
    ...primaryNav.map(({ href, label }) => ({ href, label })),
    { href: "/client-stories", label: "Client stories" },
    { href: "/blog", label: "Blog" },
    { href: "/equipment", label: "Equipment" },
    { href: "/faqs", label: "FAQs" },
  ],
  areasTitle: "Areas",
  areas: [
    ...Object.entries(towns).filter(([slug]) => major.includes(slug)).map(([slug, t]) => ({ href: areaPath(slug), label: t.name })),
    ...Object.entries(regions).map(([slug, r]) => ({ href: areaPath(slug), label: r.name })),
  ],
  contactTitle: "Contact",
  social: [
    { href: site.instagram, label: "Instagram" },
    { href: site.facebook, label: "Facebook" },
  ],
  contactPage: "Contact page",
  contactPageHref: "/contact",
  mega: "NICK KELLY",
  location: "Axminster, Devon",
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/cookies", label: "Cookies" },
  ],
  cookieSettings: "Cookie settings",
};

const display = (phone) => phone.replace(/^\+44\s?/, "0");

// `consent`: a tracking tag is set in Settings, so the visitor gets a "Cookie settings" control on every page (R32).
export default function Footer({ contact = {}, year, consent = false }) {
  const { data, hidden, E, editButton } = useCms("footer", defaults, { label: "Site footer", shared: true });
  const published = useSharedBlock("footer", defaults);
  if (hidden) return null;
  return (
    <footer className="footer ft">
      {editButton}
      <div className="wrap">
        <div className="ft-cta">
          <p className="ft-title"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></p>
          <Suspense fallback={null}><FooterLead label={<E.Text path="cta" />} labelText={published.cta} /></Suspense>
        </div>
        <div className="footer-top">
          <div className="footer-brand">
            <FullLogo dark width={230} src={data.logo} alt={data.logoAlt} />
            <E.Image path="logo" />
            <p><E.Text path="brandText" /></p>
          </div>
          <nav aria-label="Coaching">
            <div className="ft-h"><E.Text path="coachingTitle" /></div>
            {data.coaching.map((link, i) => <Link key={i} href={link.href}><E.Item path="coaching" index={i} /><E.Text path={`coaching.${i}.label`} /><E.Link path={`coaching.${i}.href`} /></Link>)}
            <E.Add path="coaching" label="Add link" />
          </nav>
          <nav aria-label="Popular areas">
            <div className="ft-h"><E.Text path="areasTitle" /></div>
            {data.areas.map((link, i) => <Link key={i} href={link.href}><E.Item path="areas" index={i} /><E.Text path={`areas.${i}.label`} /><E.Link path={`areas.${i}.href`} /></Link>)}
            <E.Add path="areas" label="Add area" />
          </nav>
          <div>
            <div className="ft-h"><E.Text path="contactTitle" /></div>
            {contact.phone ? <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>{display(contact.phone)}</a> : null}
            {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : null}
            {data.social.map((link, i) => <a key={i} href={link.href} target="_blank" rel="noopener noreferrer"><E.Item path="social" index={i} /><E.Text path={`social.${i}.label`} /><E.Link path={`social.${i}.href`} /></a>)}
            <E.Add path="social" label="Add social link" />
            <Link href={data.contactPageHref}><E.Text path="contactPage" /><E.Link path="contactPageHref" /></Link>
          </div>
        </div>
        <div className="ft-mega" aria-hidden="true">
          <p><E.Text path="mega" /></p>
        </div>
        <div className="footer-bottom">
          <span>© {year} {SITE_NAME}</span>
          <span><E.Text path="location" /></span>
          {data.legal.map((link, i) => <Link key={i} href={link.href}><E.Item path="legal" index={i} /><E.Text path={`legal.${i}.label`} /><E.Link path={`legal.${i}.href`} /></Link>)}
          <E.Add path="legal" label="Add link" />
          {consent ? <CookieSettingsLink className="ft-cookie"><E.Text path="cookieSettings" /></CookieSettingsLink> : null}
          <StaffLogin />
        </div>
      </div>
    </footer>
  );
}
