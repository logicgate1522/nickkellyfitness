import Image from "next/image";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";

// The booking card beside an article (wide screens). Presentational: every word and the picture are the calling
// block's (<E.Text> nodes, or plain strings in the draft preview); `tool` is its <E.Image>, `points` its list items
// (each with its own item tools) and `add` the list's "+ Add".
export default function CtaAside({ service, image, imageAlt, tool, kicker, title, titleEm, points, add, cta }) {
  return (
    <aside className="kbc" aria-label="Book a free consultation">
      <div className="kbc-card">
        <div className="kbc-stage kbc-photo"><Image src={image} alt={imageAlt} fill sizes="320px" quality={80} />{tool}</div>
        <p className="kbc-kicker">{kicker}</p>
        <h2>{title} <em>{titleEm}</em></h2>
        <ul>
          {points.map((point, i) => <li key={i}><Icon name="check" size={16} />{point}</li>)}
          {add}
        </ul>
        <EnquireButton className="kb-btn" service={service}>{cta} <Icon name="arrow" size={18} /></EnquireButton>
      </div>
    </aside>
  );
}
