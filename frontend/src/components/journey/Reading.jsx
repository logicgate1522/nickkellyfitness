"use client";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import useAutoStep from "../private/useAutoStep";

const MS = 4500;

// A magazine spread: one story large, all of them listed beside it. The feature turns over on its own.
// The cards are the calling block's (home-reading): `data` = { ...data, E, editMode } with cards
// [{ href, category, minutes, title, description, image, imageAlt }] and the words readWord, minWord, goLabel.
export default function Reading({ data }) {
  const { E } = data;
  const items = data.cards || [];
  const { ref, step, play, still, go } = useAutoStep(items.length, MS);
  const at = still ? 0 : step;
  return (
    <div className="rd" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="rd-feature">
        {items.map((a, i) => (
          <Link key={i} href={a.href} data-on={i === at} tabIndex={i === at ? 0 : -1} aria-hidden={i !== at}>
            <Image src={a.image} alt={a.imageAlt} fill sizes="(max-width: 900px) 100vw, 55vw" />
            <E.Image path={`cards.${i}.image`} />
            <span className="rd-text">
              <span className="rd-meta"><b><E.Text path={`cards.${i}.category`} /></b>{data.editMode ? <span><E.Text path={`cards.${i}.minutes`} /> <E.Text path="readWord" /></span> : <><E.Text path={`cards.${i}.minutes`} /> <E.Text path="readWord" /></>}</span>
              <h3><E.Text path={`cards.${i}.title`} /></h3>
              <span className="rd-desc"><E.Text path={`cards.${i}.description`} /></span>
              <span className="rd-go"><E.Text path="goLabel" /> <Icon name="arrow" size={18} /></span>
            </span>
          </Link>
        ))}
      </div>
      <ol className="rd-list">
        {items.map((a, i) => (
          <li key={i} data-on={i === at} onMouseEnter={() => go(i)} onFocus={() => go(i)}>
            <E.Item path="cards" index={i} />
            <Link href={a.href}>
              <span className="rd-thumb"><Image src={a.image} alt={a.imageAlt} fill sizes="64px" /></span>
              <span><h3><E.Text path={`cards.${i}.title`} /></h3><small><E.Text path={`cards.${i}.category`} /> · <E.Text path={`cards.${i}.minutes`} /> <E.Text path="minWord" /></small></span>
              <Icon name="arrow" size={18} />
              <E.Link path={`cards.${i}.href`} />
            </Link>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
        <E.Add path="cards" label="Add article" />
      </ol>
    </div>
  );
}
