import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";

// One consistent way to end a section: a short line and the same booking button used everywhere.
// `text` and `label` are the calling block's own editable words (<E.Text path="…" />); `label` is its copy of
// the one primary call to action (lib/cta.js, R29).
export default function SectionCta({ text, label, train, service, className = "" }) {
  return (
    <div className={`scta ${className}`.trim()}>
      <p>{text}</p>
      <EnquireButton className="x-btn x-btn-primary" train={train} service={service}>{label} <Icon name="arrow" size={18} /></EnquireButton>
    </div>
  );
}
