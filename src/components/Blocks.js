import Icon from "./Icon";
import Reveal from "./Reveal";
import VideoLoop from "./motion/VideoLoop";

export const kit = ["Kettlebells", "Dumbbells", "TRX", "Resistance bands", "Boxing pads", "Slam balls", "Inertia Wave", "Exercise mats"];

export const sessionSteps = [
  ["Preparation", "I plan your session and pack exactly the equipment you'll need."],
  ["Arrival", "I come to your home, garden or agreed space. On time, set up and ready."],
  ["Training", "A focused 45 minutes, adjusted to your ability, your goals and how you feel today."],
  ["Departure", "I pack everything away and go. Your day carries on, with no travelling for you."],
];

export function Kit({ title = "All the kit, brought to you" }) {
  return (
    <>
      <p className="x-kit-title">{title}</p>
      <ul className="x-kit">{kit.map((k, i) => <li key={k} style={{ "--i": i }}>{k}</li>)}</ul>
    </>
  );
}

export function SessionSteps() {
  return (
    <ol className="x-steps">
      {sessionSteps.map(([t, d], i) => (
        <Reveal as="li" key={t} delay={i * 70}><span>0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>
      ))}
    </ol>
  );
}

// Large outlined words that glide sideways as the band scrolls past (scroll-driven where supported).
export function SlideBand({ words = ["Fitness", "Mindset", "Wellbeing"], dark }) {
  const row = [...words, ...words];
  return (
    <div className={`slide-band${dark ? " slide-band-dark" : ""}`} aria-hidden="true">
      <div>{row.map((w, i) => <span key={i}>{w}<i /></span>)}</div>
    </div>
  );
}

// A mock of a live coaching call: Nick's footage in the main window, a self-view and live notes.
export function CallMock() {
  return (
    <div className="call-mock">
      <div className="call-main">
        <VideoLoop name="talk" label="Nick Kelly coaching on a live video call" />
        <span className="call-live"><i /> Live session</span>
        <span className="call-name">Nick Kelly</span>
      </div>
      <div className="call-self" aria-hidden="true"><span>You</span><b><i /><i /><i /><i /><i /></b></div>
      <ul className="call-notes">
        <li><Icon name="check" size={16} /> Real-time technique coaching</li>
        <li><Icon name="check" size={16} /> Plan built around your space</li>
        <li><Icon name="check" size={16} /> Weekly check-in booked</li>
      </ul>
    </div>
  );
}
