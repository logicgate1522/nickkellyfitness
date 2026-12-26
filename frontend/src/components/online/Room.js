import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import VideoLoop from "../motion/VideoLoop";


const benefits = [
  ["home", "No travel", "No commute and no waiting around."],
  ["calendar", "Planned in advance", "So none of the time is wasted."],
  ["check", "Checked in weekly", "With honest adjustments."],
];

export default function Room() {
  return (
    <section className="on-sec room" aria-labelledby="on-room-h">
      <div className="wrap room-grid">
        <div>
          <p className="on-kicker">Consultation, plan, check-ins</p>
          <h2 id="on-room-h">Personal, <em>from the first call.</em></h2>
          <p className="on-lead">We start with a conversation about your goals. I then give you a personal plan built around your week, your space and the equipment you have, and check in with you once a week to see how it is going. I am not on a call for every session.</p>
          <ul className="room-cards">
            {benefits.map(([icon, title, text], i) => (
              <li key={title} style={{ "--i": i }}><span><Icon name={icon} size={22} /></span><b>{title}</b><small>{text}</small></li>
            ))}
          </ul>
          <div className="room-cta">
            <EnquireButton train="online">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>

        <div className="room-stage room-plain">
          <VideoLoop name="talk" className="room-video" label="Nick Kelly talking about online coaching" />
          <p className="room-cap"><b>Nick Kelly</b><small>Your plan, then a weekly check-in</small></p>
        </div>
      </div>
    </section>
  );
}
