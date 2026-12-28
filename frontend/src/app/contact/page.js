import SectionCta from "@/components/SectionCta";
import Icon from "@/components/Icon";
import VideoLoop from "@/components/motion/VideoLoop";
import Wizard from "@/components/Wizard";
import { SectionHead } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({
  title: "Contact Nick Kelly",
  description: "Contact Nick Kelly, home personal trainer in Axminster. He comes to your home across East Devon, West Dorset and Somerset, and coaches online.",
  path: "/contact",
});

export default function Contact() {
  const methods = [
    ...(site.phone ? [[`tel:${site.phone}`, "phone", "Call me", site.phone.replace(/^\+44/, "0")]] : []),
    [`mailto:${site.email}`, "chat", "Email me", site.email],
    [site.instagram, "people", "Instagram", "@nickkellyfitness"],
    [site.facebook, "people", "Facebook", "nickkellyfitness"],
  ];
  return (
    <div className="stk">
    <section className="section">
      <div className="wrap contact-grid">
        <div>
          <div className="section-head">
            <p className="x-tag"><i /> Contact</p>
            <h1>Prefer to speak directly?</h1>
            <p className="lead">Call or message me, or fill in two quick steps and I&apos;ll get back to you.</p>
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
    </section>
    <section className="section section-soft">
      <div className="wrap">
        <SectionHead eyebrow="Based in" title="Axminster, Devon">Private training within about 45 minutes&apos; drive. Online coaching everywhere else.</SectionHead>
        <SectionCta text="Prefer to book straight away? It takes a minute." />
      </div>
    </section>
    <SectionStack root=".stk" settle round flow />
    </div>
  );
}
