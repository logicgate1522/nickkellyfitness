"use client";
import SectionCta from "../SectionCta";
import useAutoStep from "../private/useAutoStep";

const MS = 3000;

// The shared shape of the page's story: a large picture stage, and beside it the steps that drive it.
// Presentational: the calling block passes its own words as nodes (<E.Text …/>) — `num`, `kicker`, `title`,
// each item's `name` / `meta` / `text`, `ctaText` / `ctaLabel` — plus its `editButton` and list tools
// (`item={(i) => <E.Item …/>}`, `add={<E.Add …/>}`).
export default function Chapter({ id, num, kicker, title, items, editButton, item, add, ctaText, ctaLabel }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS, 0.35);
  const at = still ? 0 : step;
  return (
    <section className={`ab-ch ab-ch-${id}`} id={id} ref={ref} aria-labelledby={`${id}-h`} style={{ "--ms": `${MS}ms` }}>
      {editButton}
      <div className="ab-stage">
        {items.map((s, i) => (
          <div key={i} className="ab-frame" data-on={i === at} aria-hidden={i !== at}>
            {s.media}
            <div className="ab-over" key={`${i === at}-${play}`}>{s.over}</div>
          </div>
        ))}
      </div>
      <div className="ab-col">
        <p className="ab-kicker">{num} · {kicker}</p>
        <h2 id={`${id}-h`}>{title}</h2>
        <ol className="ab-steps">
          {items.map((s, i) => (
            <li key={i} data-on={i === at} data-done={i < at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <b>{s.name}</b>{s.meta && <small>{s.meta}</small>}
              </button>
              <div><p>{s.text}</p></div>
              <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
              {item?.(i)}
            </li>
          ))}
        </ol>
        {add}
        <SectionCta text={ctaText} label={ctaLabel} />
      </div>
    </section>
  );
}
