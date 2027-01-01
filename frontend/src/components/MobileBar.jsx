"use client";

import { usePathname } from "next/navigation";

import { useCms } from "@/components/cms/useCms";
import { CTA } from "@/lib/cta";
import { useVisitorFirst } from "@/lib/visitorFirst";
import { EnquireButton } from "./Enquiry";

// The phone-width booking bar (shared block, R5).
const defaults = { cta: CTA };

export default function MobileBar() {
  const pathname = usePathname();
  // Streams in after the page and hydrates late: visitor markup first (lib/visitorFirst.jsx).
  const live = useCms("mobile-bar", defaults, { label: "Mobile booking bar", shared: true });
  const { hidden, E, editButton } = useVisitorFirst("mobile-bar", defaults, live);
  if (hidden || pathname === "/book") return null;
  const online = pathname.startsWith("/online");
  return (
    <aside className="mobile-bar" aria-label="Contact Nick">
      {editButton}
      <EnquireButton className="btn btn-call" train={online ? "online" : undefined}><E.Text path="cta" /></EnquireButton>
    </aside>
  );
}
