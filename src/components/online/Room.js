import Image from "next/image";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import Globe from "./Globe";
import { waLink, waMessages } from "@/lib/site";

const benefits = [
  ["home", "No travel", "No commute and no waiting around."],
  ["calendar", "Planned in advance", "So none of the time is wasted."],
  ["check", "Checked in weekly", "With honest adjustments."],
];

export default function Room() {
  return (
    <section className="on-sec room" aria-labelledby="on-room-h">
      <div className="room-bg" aria-hidden="true"><i /><i /><span /></div>
      <div className="wrap room-grid">
        <div>
          <p className="on-kicker">Live, personal, on screen</p>
          <h2 id="on-room-h">It feels like <em>I&apos;m in the room.</em></h2>
          <p className="on-lead">You&apos;re coached in real time. I watch your technique, correct it and encourage you, around the space and equipment you actually have.</p>
          <ul className="room-cards">
            {benefits.map(([icon, title, text], i) => (
              <li key={title} style={{ "--i": i }}><span><Icon name={icon} size={22} /></span><b>{title}</b><small>{text}</small></li>
            ))}
          </ul>
          <div className="room-cta">
            <EnquireButton train="online">Request a live session <Icon name="arrow" size={18} /></EnquireButton>
            <a className="on-wa" href={waLink(waMessages.online)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> WhatsApp Nick</a>
          </div>
        </div>

        <div className="room-stage">
          <div className="room-halo" aria-hidden="true" />
          <Globe />
          {["screen", "chat"].map((icon, i) => (
            <div key={icon} className="room-orbit" style={{ "--i": i }} aria-hidden="true"><i><Icon name={icon} size={18} /></i></div>
          ))}
          <div className="room-float room-nick" aria-hidden="true">
            <Image src="/media/nick-cutout.webp" alt="" width={46} height={46} />
            <p><b>Nick is coaching</b><small><i />Live, one-to-one</small></p>
          </div>
          <div className="room-float room-cue" aria-hidden="true"><p><small>Technique</small><b>“Chest up. Lovely.”</b></p></div>
          <div className="room-float room-done" aria-hidden="true"><span><Icon name="check" size={18} /></span><p><b>Weekly check-in</b><small>Plan adjusted</small></p></div>
        </div>
      </div>
    </section>
  );
}
