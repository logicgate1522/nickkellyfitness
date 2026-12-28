import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";

// One consistent way to end a section: a short line and the same booking button used everywhere.
export default function SectionCta({ text = "Ready to talk it through? It starts with a free 15-minute call.", train, service, className = "" }) {
  return (
    <div className={`scta ${className}`.trim()}>
      <p>{text}</p>
      <EnquireButton className="x-btn x-btn-primary" train={train} service={service}>Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
    </div>
  );
}
