"use client";
import SectionCta from "../SectionCta";
import Image from "next/image";
import useAutoStep from "../private/useAutoStep";

// The three things none of us want to lose, each as a picture. They open one after another.
const panels = [
  { name: "Strength", line: "To lift, carry and get up with ease.", img: "/photos/client-bosu.jpg", pos: "12% 50%" },
  { name: "Mobility", line: "To reach, bend and turn comfortably.", img: "/photos/client-mobility.jpg", pos: "50% 0%" },
  { name: "Independence", line: "To keep doing life your own way.", img: "/photos/partner-medball.jpg", pos: "78% 0%" },
];
const MS = 3000;

export default function Why() {
  const { ref, step, play, still, go } = useAutoStep(panels.length, MS, 0.35);
  const at = still ? 0 : step;
  return (
    <section className="ab-ch ab-why" ref={ref} aria-labelledby="ab-why-h" style={{ "--ms": `${MS}ms` }}>
      <div className="ab-col">
        <p className="ab-kicker">03 · Why over-40s</p>
        <h2 id="ab-why-h">I&apos;m in it <em>with you.</em></h2>
        <div className="ab-me">
          <Image src="/images/nick-real.jpg" alt="Nick Kelly" width={92} height={92} />
          <blockquote>As I&apos;m approaching 50 myself, I know that staying fit and active becomes more important as we get older.</blockquote>
        </div>
        <p>We all get the odd ache and pain, and none of us want to lose our strength, mobility or independence as the years go by.</p>
        <p>Home personal training isn&apos;t just for younger people or those who are already in great shape. It&apos;s about looking after yourself, keeping your body moving and making sure you&apos;re able to enjoy life to the fullest.</p>
        <SectionCta text="Let's talk about what you want to get back." />
      </div>
      <ul className="ab-panels">
        {panels.map((p, i) => (
          <li key={p.name} data-on={i === at} onMouseEnter={() => go(i)}>
            <Image src={p.img} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: p.pos }} />
            <div>
              <h3>{p.name}</h3>
              <p>{p.line}</p>
            </div>
            <i key={`${i === at}-${play}`} data-run={i === at && play} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}
