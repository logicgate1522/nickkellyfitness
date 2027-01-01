"use client";

import { useCms } from "@/components/cms/useCms";
import Icon from "@/components/Icon";
import VideoLoop from "@/components/motion/VideoLoop";
import SectionCta from "@/components/SectionCta";
import { SectionHead } from "@/components/sections";
import { useSiteContact } from "@/components/SiteContact";
import Wizard from "@/components/Wizard";
import { CTA } from "@/lib/cta";
import { site } from "@/lib/site";

// /contact: block "contact-page". Phone and email come only from Settings → Your business (R27); the social
// profiles are the page's own links.
const defaults = {
  tag: "Contact",
  // R29: the H1 names the page; the original question leads the paragraph below it.
  title: "Contact Nick Kelly",
  lead: "Prefer to speak directly? Call or message me, or fill in two quick steps and I'll get back to you.",
  videoLabel: "Nick Kelly",
  videoCaption: "Nick, Axminster",
  callTitle: "Call me",
  emailTitle: "Email me",
  social: [
    { href: site.instagram, title: "Instagram", text: "@nickkellyfitness" },
    { href: site.facebook, title: "Facebook", text: "nickkellyfitness" },
  ],
  basedEyebrow: "Based in",
  basedTitle: "Axminster, Devon",
  basedText: "Private training within about 45 minutes' drive. Online coaching everywhere else.",
  ctaText: "Prefer to book straight away? It takes a minute.",
  cta: CTA,
};

const display = (phone) => phone.replace(/^\+44\s?/, "0");

export default function ContactBody() {
  const { data, hidden, E, editButton } = useCms("contact-page", defaults, { label: "Contact page" });
  const contact = useSiteContact();
  if (hidden) return null;
  return (
    <>
      {editButton}
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <div className="section-head">
              <p className="x-tag"><i /> <E.Text path="tag" /></p>
              <h1><E.Text path="title" /></h1>
              <p className="lead"><E.Text path="lead" /></p>
            </div>
            <div className="contact-video"><VideoLoop name="talk" label={data.videoLabel} /><span><i /> <E.Text path="videoCaption" /></span></div>
            <ul className="contact-methods">
              {contact.phone ? (
                <li><a href={`tel:${contact.phone.replace(/\s+/g, "")}`}><Icon name="phone" size={26} /><span><strong><E.Text path="callTitle" /></strong><small>{display(contact.phone)}</small></span></a></li>
              ) : null}
              {contact.email ? (
                <li><a href={`mailto:${contact.email}`}><Icon name="chat" size={26} /><span><strong><E.Text path="emailTitle" /></strong><small>{contact.email}</small></span></a></li>
              ) : null}
              {data.social.map((s, i) => (
                <li key={i}>
                  <E.Item path="social" index={i} />
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    <Icon name="people" size={26} />
                    <span><strong><E.Text path={`social.${i}.title`} /></strong><small><E.Text path={`social.${i}.text`} /></small></span>
                    <E.Link path={`social.${i}.href`} />
                  </a>
                </li>
              ))}
              <E.Add path="social" label="Add profile" />
            </ul>
          </div>
          <div className="wizard-card">
            <Wizard />
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow={<E.Text path="basedEyebrow" />} title={<E.Text path="basedTitle" />}><E.Text path="basedText" /></SectionHead>
          <SectionCta text={<E.Text path="ctaText" />} label={<E.Text path="cta" />} />
        </div>
      </section>
    </>
  );
}
