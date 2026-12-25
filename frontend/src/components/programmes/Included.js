import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { programmes } from "@/lib/content";

// The three programmes as plan cards: a real still of the coaching, a tier meter, what is included and who it suits.
// Prices are deliberately not shown. People get in touch, and I talk it through with them.
const photos = [
  ["/media/bands.jpg", "Setting up resistance bands by the sea"],
  ["/media/bandpull.jpg", "Pulling resistance bands by the sea"],
  ["/media/kettlebell.jpg", "Pressing a kettlebell overhead on the beach"],
];
const everyone = ["45-minute private sessions at your home", "All equipment supplied", "A plan built around you"];

export default function Included({ variant = "page" }) {
  return (
    <div className="inc" data-variant={variant}>
      <ul className="inc-grid">
        {programmes.map((p, i) => (
          <li key={p.name} className="inc-card" data-n={i}>
            <figure className="inc-photo">
              <Image src={photos[i][0]} alt={photos[i][1]} fill sizes="(max-width: 900px) 84vw, 30vw" />
              <figcaption><b>{p.days}</b> days</figcaption>
            </figure>
            <div className="inc-body">
              <p className="inc-meter" aria-label={`Step ${i + 1} of 3`}>{[0, 1, 2].map((b) => <i key={b} data-on={b <= i} />)}<span>Step {i + 1}</span></p>
              <h3>{p.name} <em>{p.days}</em></h3>
              <p className="inc-label">{p.label}</p>
              <p className="inc-line">{p.line}</p>
              <ul className="inc-points">
                {p.points.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}
              </ul>
              <p className="inc-for"><b>Best if</b> {p.for.charAt(0).toLowerCase() + p.for.slice(1)}</p>
              <EnquireButton className="inc-btn" service={`${p.name} ${p.days}`} train="home">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
            </div>
          </li>
        ))}
      </ul>
      <div className="inc-all">
        <p><b>Every programme includes</b></p>
        <ul>{everyone.map((t) => <li key={t}><Icon name="check" size={16} />{t}</li>)}</ul>
        <p className="inc-note">Get in touch and I&apos;ll talk you through the right programme and the cost, with no obligation.</p>
      </div>
    </div>
  );
}
