import Image from "next/image";
import Link from "next/link";

// Three of the newest articles as photo cards, for the /blog hero.
export default function HeroArticleCards({ items }) {
  return (
    <ul className="kp">
      {items.map((a, n) => (
        <li key={a.slug} style={{ "--n": n }}>
          <Link href={`/blog/${a.slug}`}>
            <Image src={a.img} alt="" fill loading="eager" sizes="(max-width: 900px) 30vw, 230px" />
            <span>
              <small>{a.category}</small>
              <b>{a.title}</b>
              <em><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" /><path d="M8 4.6V8l2.2 1.4" /></svg>{a.minutes} min read</em>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
