import Image from "next/image";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import TownExperience from "./TownExperience";

// A bento of the local picture: Nick's film, the town in his words, the 23 years, and the garden or the living room.
export default function TownLocal({ name, town, photo }) {
  return (
    <div className="wrap tl">
      <div className="tl-grid">
        <figure className="tl-video" data-a="up" style={{ "--i": 0 }}>
          <VideoLoop name="meet-nick" className="tl-media" />
          <figcaption><Icon name="pin" size={14} /><span>At home in {name}</span></figcaption>
        </figure>

        <article className="tl-copy" data-a="up" style={{ "--i": 1 }}>
          <p className="ar-kicker">Local coaching</p>
          <h2 id="tl-h">Coaching that comes <em>to {name}.</em></h2>
          <p>{town.angle}</p>
          <p>{town.local}</p>
        </article>

        <div className="tl-stat" data-a="up" style={{ "--i": 2 }}><TownExperience /></div>

        <figure className="tl-photo" data-a="up" style={{ "--i": 3 }}>
          <Image src={photo} alt="" fill sizes="(max-width: 960px) 100vw, 26vw" className="tl-media" />
          <figcaption><Icon name="home" size={14} /><span>Your own space</span></figcaption>
        </figure>

      </div>
    </div>
  );
}
