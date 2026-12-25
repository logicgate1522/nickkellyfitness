import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { programmes } from "@/lib/content";

// The three programmes side by side: what each one is, what it includes and who it suits.
// Prices are deliberately not shown; Nick shares them on the free consultation.
const everyone = ["45-minute private sessions at your home", "All equipment supplied", "A plan built around you"];

export default function Included() {
  return (
    <div className="inc">
      <ul className="inc-grid">
        {programmes.map((p, i) => (
          <li key={p.name} className="inc-card" data-n={i}>
            <p className="inc-days"><b>{p.days}</b><span>days</span></p>
            <h3>{p.name} <em>{p.days}</em></h3>
            <p className="inc-label">{p.label}</p>
            <p className="inc-line">{p.line}</p>
            <ul className="inc-points">
              {p.points.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}
            </ul>
            <p className="inc-for"><b>Best if</b> {p.for.charAt(0).toLowerCase() + p.for.slice(1)}</p>
            <EnquireButton className="inc-btn" service={`${p.name} ${p.days}`} train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
          </li>
        ))}
      </ul>
      <div className="inc-all">
        <p><b>Every programme includes</b></p>
        <ul>{everyone.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}</ul>
        <p className="inc-note">Pricing is shared on your free consultation, so you can choose with Nick.</p>
      </div>
    </div>
  );
}
