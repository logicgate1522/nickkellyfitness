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
    <div className="mobile-bar">
      <EnquireButton className="btn btn-primary" train={online ? "online" : undefined}>Enquire</EnquireButton>
      <a className="btn btn-ghost" href={site.phoneHref}><Icon name="phone" size={18} /> Call</a>
      <a className="btn btn-ghost" href={waLink(online ? waMessages.online : waMessages.private)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp</a>
    </div>
  );
}
