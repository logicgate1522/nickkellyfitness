import Icon from "@/components/Icon";
import VideoLoop from "@/components/motion/VideoLoop";
import Wizard from "@/components/Wizard";
import { SectionHead } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { site, waLink, waMessages } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Nick Kelly | Call, WhatsApp or Enquire",
  description: "Call, WhatsApp or send a quick tap-through enquiry to Nick Kelly Fitness in Axminster.",
  path: "/contact",
});

export default function Contact() {
  const methods = [
    [site.phoneHref, "phone", "Call Nick", site.phoneDisplay],
    [waLink(waMessages.default), "chat", "Chat on WhatsApp", "Start a conversation about your goals"],
    [site.instagram, "people", "Instagram", "@nickkellyfitness"],
    [site.facebook, "people", "Facebook", "nickkellyfitness"],
  ];
  return (
    <section className="section">
      <div className="wrap contact-grid">
        <div>
          <div className="section-head">
            <p className="x-tag"><i /> Contact</p>
            <h1>Prefer to speak directly?</h1>
            <p className="lead">Call or message me, or answer three quick questions and I&apos;ll get back to you.</p>
          </div>
          <div className="contact-video"><VideoLoop name="talk" label="Nick Kelly" /><span><i /> Nick, Axminster</span></div>
          <ul className="contact-methods">
            {methods.map(([href, icon, title, text]) => (
              <li key={title}>
                <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                  <Icon name={icon} size={26} />
                  <span><strong>{title}</strong><small>{text}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="wizard-card">
          <Wizard />
        </div>
      </div>
      <div className="wrap" style={{ marginTop: "3rem" }}>
        <SectionHead eyebrow="Based in" title="Axminster, Devon">Private training within about 45 minutes&apos; drive. Online coaching everywhere else.</SectionHead>
      </div>
    </section>
  );
}
