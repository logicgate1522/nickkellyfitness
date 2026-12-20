"use client";
import VideoLoop from "../motion/VideoLoop";
import useAutoStep from "../private/useAutoStep";
import Years from "./Years";

// Nick speaking to camera, in three chapters. The camera moves in or across for each one.
// The footage here is used nowhere in the journey below.
const chapters = [
  { tab: "Who I am", text: "I'm Nick Kelly, a private personal trainer based in Axminster. I'm approaching 50 myself, so I know staying fit and active matters more as we get older." },
  { tab: "What I believe", text: "There is no standard programme, because there is no standard client. I make the programme fit you: patient progress and confidence, not punishment." },
  { tab: "My experience", text: "Coaching since 2003, ten of those years with private clients in Dubai. I know when to push, when to adapt, and when you're capable of more than you believe." },
];
const MS = 6000;

export default function Film({ children }) {
  const { ref, step, play, still, go } = useAutoStep(chapters.length, MS, 0.2);
  const at = still ? 0 : step;
  return (
    <section className="ab-hero" ref={ref} style={{ "--ms": `${MS}ms` }}>
      <div className="ab-film" data-shot={at}><VideoLoop name="talk" label="Nick talking about his coaching" eager /></div>
      <Years />
      <div className="wrap ab-hero-grid">
        <div className="ab-intro">{children}</div>
        <div className="ab-chapters">
          {chapters.map((c, i) => (
            <div key={c.tab} className="ab-chapter" data-on={i === at}>
              <button type="button" aria-pressed={i === at} onClick={() => go(i)}>
                <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
                <span>0{i + 1}</span>{c.tab}
              </button>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
      <a className="ab-next" href="#journey">How I got here</a>
    </section>
  );
}
