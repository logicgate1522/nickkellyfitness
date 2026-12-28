"use client";
import SectionCta from "../SectionCta";
import useAutoStep from "../private/useAutoStep";

const MS = 3000;

// The shared shape of the page's story: a large picture stage, and beside it the steps that drive it.
export default function Chapter({ id, num, kicker, title, items }) {
  const { ref, step, play, still, go } = useAutoStep(items.length, MS, 0.35);
  const at = still ? 0 : step;
  return (
    <section className={`ab-ch ab-ch-${id}`} id={id} ref={ref} aria-labelledby={`${id}-h`} style={{ "--ms": `${MS}ms` }}>
      <div className="ab-stage">
        {items.map((s, i) => (
          <div key={s.name} className="ab-frame" data-on={i === at} aria-hidden={i !== at}>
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
            <li key={s.name} data-on={i === at} data-done={i < at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <b>{s.name}</b>{s.meta && <small>{s.meta}</small>}
              </button>
              <div><p>{s.text}</p></div>
              <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
            </li>
          ))}
        </ol>
        <SectionCta text="Want to train with me? Start with a free call." />
      </div>
    </section>
  );
}
