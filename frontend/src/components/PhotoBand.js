import Image from "next/image";

// Three real stills of me coaching, shown whole. Used to give pages that are mostly text a human face.
const shots = [
  ["/media/jetty.jpg", "Resistance band work on the jetty", "On the jetty"],
  ["/media/bands.jpg", "Setting up resistance bands by the sea", "Band work"],
  ["/media/kettlebell.jpg", "Pressing a kettlebell overhead on the beach", "Kettlebell press"],
];

export default function PhotoBand({ title = "In a session with me" }) {
  return (
    <div className="pband">
      <p className="pband-title">{title}</p>
      <ul>
        {shots.map(([src, alt, cap]) => (
          <li key={src}><figure><Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 30vw" /><figcaption>{cap}</figcaption></figure></li>
        ))}
      </ul>
    </div>
  );
}
