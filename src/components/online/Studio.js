"use client";
import Icon from "../Icon";

const times = (n) => Array.from({ length: n }, (_, i) => i);

// One little animated scene per service, in the order of onlineServices.
const scenes = {
  "live-one-to-one": () => (
    <div className="scn scn-live">
      <span className="scn-ring"><Icon name="chat" size={40} /></span>
      <div className="scn-wave">{times(22).map((i) => <i key={i} style={{ "--i": i }} />)}</div>
      <p>Watching, correcting, encouraging</p>
    </div>
  ),
  "online-fitness-classes": () => (
    <div className="scn scn-class">
      <div>{times(9).map((i) => <span key={i} style={{ "--i": i }}><Icon name="people" size={26} /></span>)}</div>
      <p>Classes are on the way. Register your interest.</p>
    </div>
  ),
  "online-consultations": () => (
    <div className="scn scn-call">
      <span className="scn-msg">What would you like to change?</span>
      <span className="scn-msg me">Feel stronger again.</span>
      <span className="scn-msg">Good. Let&apos;s plan around your week.</span>
      <span className="scn-timer">Free 15-minute call</span>
    </div>
  ),
  "online-programmes": () => (
    <div className="scn scn-plan">
      {["Strength", "Walk", "Mobility", "Check-in"].map((d, i) => <span key={d} style={{ "--i": i }}><i><Icon name="check" size={18} /></i><b>{d}</b><em /></span>)}
      <p>An example week</p>
    </div>
  ),
};

// One service's scene in the device, for that service's own page.
export function Device({ slug }) {
  const Scene = scenes[slug];
  return <div className="studio-device" aria-hidden="true"><div className="studio-screen"><Scene /></div></div>;
}
