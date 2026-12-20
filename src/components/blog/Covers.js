"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const MS = 3600;

// A stack of magazine covers. The front one is dealt to the back and the next story comes forward.
export default function Covers({ items }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS, 0.3);
  const at = still ? 0 : step;
  const n = items.length;
  return (
    <div className="kb-covers" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="kb-stack">
        {items.map((a, i) => {
          const pos = (i - at + n) % n;
          return (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="kb-cover" data-pos={pos < 3 ? pos : pos === n - 1 ? "out" : "wait"} tabIndex={pos ? -1 : 0} aria-hidden={pos !== 0}>
              <Image src={a.img} alt="" fill loading="eager" sizes="(max-width: 900px) 80vw, 380px" />
              <span>
                <small>{a.category} · {a.minutes} min read</small>
                <b>{a.title}</b>
                <em>Read this <Icon name="arrow" size={16} /></em>
              </span>
              <i key={`${pos}-${play}`} data-run={pos === 0 && play} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
      <div className="kb-dots">
        {items.map((a, i) => <button key={a.slug} type="button" aria-label={`Show: ${a.title}`} aria-pressed={i === at} onClick={() => go(i)} />)}
      </div>
    </div>
  );
}
