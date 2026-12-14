import Image from "next/image";
import Link from "next/link";
import { EnquireButton } from "../Enquiry";
import Icon from "../Icon";
import { Barbell, Pulse } from "./Art";

const features = [
  ["home", "I Come to You", "(Home Training)"],
  ["screen", "Train Online", "(1-to-1 & Classes)"],
  ["dumbbell", "All Equipment", "Provided"],
];

export default function Hero() {
  return (
    <section className="h-hero">
      <div className="h-hero-media">
        <Image src="/images/coaching-squat.jpg" alt="A coach guiding a client through a kettlebell goblet squat in a living room" fill sizes="100vw" loading="eager" fetchPriority="high" />
      </div>
      <div className="fx-chalk" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--n": i }} />)}</div>
      <Pulse className="fx-hero-pulse" />
      <div className="wrap">
        <div className="h-hero-copy">
          <p className="h-motto">Fitness · Mindset · Wellbeing</p>
          <h1>
            <span style={{ "--i": 0 }}>Your Strongest</span> <span style={{ "--i": 1 }}>Years Are</span> <span style={{ "--i": 2 }}>Still Ahead.<Barbell className="fx-hero-bar" length={560} /></span>
          </h1>
          <p className="h-hero-lead">Personal, private and online coaching for men and women over 40, with 23 years of proven experience.</p>
          <ul className="h-features">
            {features.map(([icon, a, b]) => (
              <li key={a}><Icon name={icon} size={30} /><span>{a}<br />{b}</span></li>
            ))}
          </ul>
          <div className="h-actions">
            <EnquireButton className="h-btn h-btn-glow">Find the Right Coaching for You <Icon name="arrow" size={18} /></EnquireButton>
            <Link className="h-btn h-btn-outline" href="/about-nick">See My Approach <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
