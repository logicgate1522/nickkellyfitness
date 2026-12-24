"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const MS = 4500;

// A magazine spread: one story large, all of them listed beside it. The feature turns over on its own.
export default function Reading({ items }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS);
  const at = still ? 0 : step;
  return (
    <div className="rd" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="rd-feature">
        {items.map((a, i) => (
          <Link key={a.slug} href={`/blog/${a.slug}`} data-on={i === at} tabIndex={i === at ? 0 : -1} aria-hidden={i !== at}>
            <Image src={a.img} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" />
            <span className="rd-text">
              <span className="rd-meta"><b>{a.category}</b>{a.minutes} min read</span>
              <h3>{a.title}</h3>
              <span className="rd-desc">{a.description}</span>
              <span className="rd-go">Read the article <Icon name="arrow" size={18} /></span>
            </span>
          </Link>
        ))}
      </div>
      <ol className="rd-list">
        {items.map((a, i) => (
          <li key={a.slug} data-on={i === at} onMouseEnter={() => go(i)} onFocus={() => go(i)}>
            <Link href={`/blog/${a.slug}`}>
              <span className="rd-thumb"><Image src={a.img} alt="" fill sizes="64px" /></span>
              <span><h3>{a.title}</h3><small>{a.category} · {a.minutes} min</small></span>
              <Icon name="arrow" size={18} />
            </Link>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  );
}
