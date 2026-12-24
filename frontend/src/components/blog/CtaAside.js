import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { site } from "@/lib/site";

export default function CtaAside({ service }) {
  return (
    <aside className="kbc" aria-label="Book a free consultation">
      <div className="kbc-card">
        <div className="kbc-stage kbc-photo"><Image src="/images/kettlebell-beach.jpg" alt="Nick Kelly lifting a kettlebell on the beach" fill sizes="320px" quality={80} /></div>
        <p className="kbc-kicker">Free 15-minute call</p>
        <h2>Train at home, with <em>Nick.</em></h2>
        <ul>
          <li><Icon name="check" size={16} />One-to-one, at your door</li>
          <li><Icon name="check" size={16} />All equipment supplied</li>
          <li><Icon name="check" size={16} />23 years&apos; coaching experience</li>
        </ul>
        <EnquireButton className="kb-btn" service={service}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </aside>
  );
}
