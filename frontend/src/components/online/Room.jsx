"use client";
import { useCms } from "@/components/cms/useCms";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import { CTA } from "@/lib/cta";
import VideoLoop from "../motion/VideoLoop";

// /online-personal-training, "Consultation, plan, check-ins" (block "online-room"). Icons stay in code, by position.
const ICONS = ["home", "calendar", "check"];
const defaults = {
  kicker: "Consultation, plan, check-ins",
  title: "Personal,",
  titleEm: "from the first call.",
  lead: "We start with a conversation about your goals. I then give you a personal plan built around your week, your space and the equipment you have, and check in with you once a week to see how it is going. I am not on a call for every session.",
  benefits: [
    { title: "No travel", text: "No commute and no waiting around." },
    { title: "Planned in advance", text: "So none of the time is wasted." },
    { title: "Checked in weekly", text: "With honest adjustments." },
  ],
  cta: CTA,
  captionName: "Nick Kelly",
  captionText: "Your plan, then a weekly check-in",
};

export default function Room() {
  const { data, hidden, E, editButton } = useCms("online-room", defaults, { label: "Online coaching: how it feels" });
  if (hidden) return null;
  return (
    <section className="on-sec room" aria-labelledby="on-room-h">
      {editButton}
      <div className="wrap room-grid">
        <div>
          <p className="on-kicker"><E.Text path="kicker" /></p>
          <h2 id="on-room-h"><E.Text path="title" /> <em><E.Text path="titleEm" /></em></h2>
          <p className="on-lead"><E.Text path="lead" multiline /></p>
          <ul className="room-cards">
            {data.benefits.map((b, i) => (
              <li key={i} style={{ "--i": i }}><span><Icon name={ICONS[i] || ICONS[2]} size={22} /></span><b><E.Text path={`benefits.${i}.title`} /></b><small><E.Text path={`benefits.${i}.text`} /></small><E.Item path="benefits" index={i} /></li>
            ))}
          </ul>
          <E.Add path="benefits" label="Add benefit" />
          <div className="room-cta">
            <EnquireButton train="online"><E.Text path="cta" /> <Icon name="arrow" size={18} /></EnquireButton>
          </div>
        </div>

        <div className="room-stage room-plain">
          <VideoLoop name="talk" className="room-video" label="Nick Kelly talking about online coaching" />
          <p className="room-cap"><b><E.Text path="captionName" /></b><small><E.Text path="captionText" /></small></p>
        </div>
      </div>
    </section>
  );
}
