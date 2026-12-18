"use client";
import { usePathname } from "next/navigation";
import { site, waLink, waMessages } from "@/lib/site";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";

export default function MobileBar() {
  const pathname = usePathname();
  if (pathname === "/book") return null;
  const online = pathname.startsWith("/online");
  return (
    <aside className="mobile-bar" aria-label="Contact Nick">
      <EnquireButton className="btn btn-call" train={online ? "online" : undefined}>Book free consultation</EnquireButton>
      <a className="btn btn-ghost" href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}><Icon name="phone" size={18} /> Call</a>
      <a className="btn btn-ghost" href={waLink(online ? waMessages.online : waMessages.private)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Nick"><Icon name="chat" size={18} /></a>
    </aside>
  );
}
