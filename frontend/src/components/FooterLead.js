"use client";
import { usePathname } from "next/navigation";
import { useHydrated } from "@/lib/visitorFirst";
import { EnquireButton } from "./Enquiry";
import Wizard from "./Wizard";

// One form, at the bottom of every page: the same booking form as the "Book a free consultation" buttons,
// so every enquiry goes through the same steps, the same tracking and the same inbox.
// Pages that already are the form, or are legal text, get the plain button instead.
const plain = ["/book", "/contact", "/privacy", "/terms", "/cookies"];

// `label`: the footer block's own copy of the call to action (editable in place).
export default function FooterLead({ label, labelText }) {
  const path = usePathname() || "/";
  // streams in after the page: the published words first, the editable label once hydrated
  const hydrated = useHydrated();
  if (plain.some((p) => path === p || path.startsWith(`${p}/`))) {
    return <div className="ft-actions"><EnquireButton className="ft-act ft-book"><span>{hydrated ? label : labelText}</span></EnquireButton></div>;
  }
  return (
    <div className="ft-form" id="enquire">
      <Wizard heading="div" headingClass="h2-like" layout="foot" />
    </div>
  );
}
