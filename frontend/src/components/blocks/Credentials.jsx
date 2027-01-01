"use client";

import Link from "next/link";

import Icon from "@/components/Icon";
import { useCms } from "@/components/cms/useCms";

// Nick's qualifications strip (R26: as listed on the previous website's About page; the owner confirms them).
const defaults = {
  items: ["YMCA Level 3 Personal Trainer", "Advanced Fitness Instructing", "Movement Analysis", "TRX", "Kettlebell Instructor", "Boxercise"],
  aboutLabel: "About Nick",
  aboutHref: "/about-nick",
};

export default function Credentials() {
  const { data, hidden, E, editButton } = useCms("credentials", defaults, { label: "Qualifications strip (site-wide)", shared: true });
  if (hidden) return null;
  return (
    <div className="tr-creds">
      {editButton}
      <ul className="wrap" aria-label="Nick's qualifications">
        {data.items.map((c, i) => (
          <li key={i}><E.Item path="items" index={i} /><Icon name="check" size={14} /> <E.Text path={`items.${i}`} /></li>
        ))}
        <E.Add path="items" label="Add qualification" />
        <li><Link href={data.aboutHref}><E.Text path="aboutLabel" /><E.Link path="aboutHref" /></Link></li>
      </ul>
    </div>
  );
}
