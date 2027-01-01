"use client";

import Link from "next/link";

import { useCms } from "@/components/cms/useCms";

// The 404 page's words (block "not-found"). The first link is the main button.
const defaults = {
  eyebrow: "Page not found",
  title: "That page has moved.",
  lead: "Let's get you back on track.",
  links: [
    { label: "Home", href: "/" },
    { label: "Areas covered", href: "/areas" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function NotFoundBody() {
  const { data, hidden, E, editButton } = useCms("not-found", defaults, { label: "Page not found" });
  if (hidden) return null;
  return (
    <div className="section">
      {editButton}
      <div className="wrap narrow section-head center">
        <p className="eyebrow"><E.Text path="eyebrow" /></p>
        <h1><E.Text path="title" /></h1>
        <p className="lead"><E.Text path="lead" multiline /></p>
        <div className="actions" style={{ justifyContent: "center" }}>
          {data.links.map((l, i) => (
            <Link key={i} className={i ? "btn btn-ghost" : "btn btn-primary"} href={l.href}><E.Text path={`links.${i}.label`} /><E.Link path={`links.${i}.href`} /><E.Item path="links" index={i} /></Link>
          ))}
          <E.Add path="links" label="Add link" />
        </div>
      </div>
    </div>
  );
}
