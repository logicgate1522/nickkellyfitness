"use client";
import Image from "next/image";
import Icon from "../Icon";
import VideoLoop from "../motion/VideoLoop";
import TownExperience from "./TownExperience";

// A bento of the local picture: my film, the town in my words, the 23 years, and the garden or the living room.
// Every word and the photo are the town block's own: `data` = { ...data, E } of "town-<slug>".
export default function TownLocal({ data }) {
  const { E } = data;
  return (
    <div className="wrap tl">
      <div className="tl-grid">
        <figure className="tl-video" data-a="up" style={{ "--i": 0 }}>
          <VideoLoop name="meet-nick" className="tl-media" />
          <figcaption><Icon name="pin" size={14} /><span><E.Text path="filmCap" /></span></figcaption>
        </figure>

        <article className="tl-copy" data-a="up" style={{ "--i": 1 }}>
          <p className="ar-kicker"><E.Text path="localKicker" /></p>
          <h2 id="tl-h"><E.Text path="localTitle" /><em><E.Text path="localTitleEm" /></em></h2>
          <p><E.Text path="lead" /></p>
          <p><E.Text path="local" /></p>
        </article>

        <div className="tl-stat" data-a="up" style={{ "--i": 2 }}><TownExperience /></div>

        <figure className="tl-photo" data-a="up" style={{ "--i": 3 }}>
          <Image src={data.photo} alt={data.photoAlt} fill sizes="(max-width: 960px) 100vw, 26vw" className="tl-media" />
          <E.Image path="photo" />
          <figcaption><Icon name="home" size={14} /><span><E.Text path="photoCap" /></span></figcaption>
        </figure>

      </div>
    </div>
  );
}
