"use client";

import Image from "next/image";

import { useCms } from "@/components/cms/useCms";

// Three real stills of me coaching, shown whole: gives pages that are mostly text a human face (shared block).
const defaults = {
  title: "In a session with me",
  shots: [
    { src: "/media/jetty.jpg", alt: "Resistance band work on the jetty", caption: "On the jetty" },
    { src: "/media/bands.jpg", alt: "Setting up resistance bands by the sea", caption: "Band work" },
    { src: "/media/kettlebell.jpg", alt: "Pressing a kettlebell overhead on the beach", caption: "Kettlebell press" },
  ],
};

export default function PhotoBand() {
  const { data, hidden, E, editButton } = useCms("photo-band", defaults, { label: "Photo strip (site-wide)", shared: true });
  if (hidden) return null;
  return (
    <div className="pband">
      {editButton}
      <p className="pband-title"><E.Text path="title" /></p>
      <ul>
        {data.shots.map((shot, i) => (
          <li key={i}>
            <E.Item path="shots" index={i} />
            <figure><Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 700px) 100vw, 30vw" /><E.Image path={`shots.${i}.src`} /><figcaption><E.Text path={`shots.${i}.caption`} /></figcaption></figure>
          </li>
        ))}
        <E.Add path="shots" label="Add photo" />
      </ul>
    </div>
  );
}
