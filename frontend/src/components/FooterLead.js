"use client";
import { usePathname } from "next/navigation";
import { EnquireButton } from "./Enquiry";
import Wizard from "./Wizard";

// One form, at the bottom of every page: the same booking form as the "Book a free consultation" buttons,
// so every enquiry goes through the same steps, the same tracking and the same inbox.
// Pages that already are the form, or are legal text, get the plain button instead.
const plain = ["/book", "/contact", "/privacy", "/terms", "/cookies"];

export default function FooterLead() {
  const path = usePathname() || "/";
  if (plain.some((p) => path === p || path.startsWith(`${p}/`))) {
    return <div className="ft-actions"><EnquireButton className="ft-act ft-book"><span>Book a free consultation</span></EnquireButton></div>;
  }
  return (
    <div className="ft-form" id="enquire">
      <Wizard heading="h2" layout="foot" />
    </div>
  );
}
