import SectionCta from "./SectionCta";
import Link from "next/link";
import Icon from "./Icon";

// A direct answer to the question people actually type, short enough to be quoted.
export function Answer({ q, children }) {
  return (
    <section className="tr-answer">
      <div className="wrap">
        <div>
          <h2>{q}</h2>
          <p>{children}</p>
          <SectionCta text="Want a straight answer for your situation? Ask me, it's free." />
        </div>
      </div>
    </section>
  );
}

const credentials = ["YMCA Level 3 Personal Trainer", "Advanced Fitness Instructing", "Movement Analysis", "TRX", "Kettlebell Instructor", "Boxercise"];

export function Credentials() {
  return (
    <div className="tr-creds">
      <ul className="wrap" aria-label="Nick's qualifications">
        {credentials.map((c) => <li key={c}><Icon name="check" size={14} /> {c}</li>)}
        <li><Link href="/about-nick">About Nick</Link></li>
      </ul>
    </div>
  );
}
