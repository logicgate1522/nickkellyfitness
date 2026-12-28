import SectionCta from "@/components/SectionCta";
import Image from "next/image";
import { EnquireButton } from "@/components/Enquiry";
import Icon from "@/components/Icon";
import ArFx from "@/components/areas/ArFx";
import { Crumbs, Head } from "@/components/areas/Shared";
import StoryHero from "@/components/stories/StoryHero";
import SectionStack from "@/components/motion/SectionStack";
import { JsonLd } from "@/components/sections";
import VideoLoop from "@/components/motion/VideoLoop";
import Reviews from "@/components/stories/Reviews";
import { testimonials } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home Personal Training Client Stories and Reviews",
  description: "What clients say about home personal training with Nick Kelly: strength, confidence, structure and a calm, private experience.",
  path: "/client-stories",
});

// Per client: the chapter title, the words to highlight (both taken from their quote), and a clip of my real coaching footage.
const chapters = {
  Angela: { title: "From rock bottom.", mark: ["rock bottom", "lost 12kg", "healthier, stronger and more positive"], film: "bandpull" },
  Simon: { title: "The gym came to me.", mark: ["gym come to me", "focused, discreet"], film: "jetty" },
  Laura: { title: "Calm and private.", mark: ["calm, private atmosphere", "without stepping into a gym"], film: "bands" },
  Brittany: { title: "Confidence I didn't think I had.", mark: ["second to none", "structure and confidence"], film: "kettlebell" },
};

const marked = (quote, phrases) => quote.split(new RegExp(`(${phrases.join("|")})`)).map((part, i) => (phrases.includes(part) ? <mark key={i}>{part}</mark> : part));

const shots = [["client-window", "client-pushup-home", "coast-press", "group-mats", "client-overhead", "partner-plank", "coast-bands"], ["client-garden-floor", "kit-coast", "client-mobility", "partner-medball", "coast-lift", "client-bosu", "group-lunges"]];

export default function Stories() {
  return (
    <ArFx>
      <JsonLd data={breadcrumbSchema([["Client stories", "/client-stories"]])} />

      <StoryHero stories={testimonials.map((t) => ({ ...t, title: chapters[t.name].title, mark: chapters[t.name].mark, film: chapters[t.name].film }))}>
        <Crumbs items={[["Client stories", "/client-stories"]]} />
        <p className="ar-kicker">Client stories</p>
        <h1 className="cs-h1">In their <em>own words.</em></h1>
        <p className="ar-lead">Four people, four starting points. Real experiences, told by the clients themselves.</p>
      </StoryHero>

      <Reviews />

      <section className="ar-sec cs-list cs-desk" id="stories" aria-labelledby="cs-list-h">
        <div className="wrap">
          <Head mid id="cs-list-h" kicker="Four stories" title={<>Where they started. <em>What changed.</em></>}>Individual results vary with circumstances and commitment.</Head>
          <ol className="cs-chapters">
            {testimonials.map((t, i) => {
              const { title, mark, film } = chapters[t.name];
              return (
                <li key={t.name} id={`story-${t.name.toLowerCase()}`} style={{ "--i": i }}>
                  <article data-a="rise" data-tone={i % 2 ? "dark" : "light"}>
                    <div className="cs-words">
                      <p className="cs-tag"><span>0{i + 1}</span>{t.tag}</p>
                      <h3>{title}</h3>
                      <blockquote><p>&ldquo;{marked(t.quote, mark)}&rdquo;</p></blockquote>
                      <p className="cs-who"><i aria-hidden="true">{t.name[0]}</i>{t.name}</p>
                    </div>
                    <div className="cs-scene" data-k={t.name.toLowerCase()}><VideoLoop name={film} className="cs-film" label="Nick Kelly coaching a session" /></div>
                  </article>
                </li>
              );
            })}
          </ol>
          <SectionCta text="Want results like these? Start with a free call." />
        </div>
      </section>


      {/* Phones and tablets: each story is its own full screen, words above and the footage below, stacking one over the next */}
      <div className="unit-group cs-sm-group">
        {testimonials.map((t, i) => {
          const { title, mark, film } = chapters[t.name];
          return (
            <section key={t.name} className="ar-sec cs-sm" id={`story-${t.name.toLowerCase()}-m`} data-tone={i % 2 ? "dark" : "light"} aria-label={`${t.name}: ${title}`}>
              {i === 0 && <p className="cs-sm-head"><b>Four stories</b>Where they started. <em>What changed.</em></p>}
              <article>
                <div className="cs-words">
                  <p className="cs-tag"><span>0{i + 1}</span>{t.tag}</p>
                  <h3>{title}</h3>
                  <blockquote><p>&ldquo;{marked(t.quote, mark)}&rdquo;</p></blockquote>
                  <p className="cs-who"><i aria-hidden="true">{t.name[0]}</i>{t.name}</p>
                </div>
                <div className="cs-scene" data-k={t.name.toLowerCase()}><VideoLoop name={film} className="cs-film" label="Nick Kelly coaching a session" /></div>
              </article>
            </section>
          );
        })}
      </div>

      <section className="cs-reel" aria-labelledby="cs-reel-h">
        <div className="wrap">
          <Head mid id="cs-reel-h" kicker="Inside a session" title={<>What the work <em>looks like.</em></>}>Photos from coaching sessions. They are not pictures of the clients quoted above.</Head>
        </div>
        {shots.map((row, r) => (
          <div className="cs-strip" data-dir={r ? "back" : "on"} key={r} aria-hidden="true">
            {[0, 1].map((k) => <ul key={k}>{row.map((s) => <li key={s}><Image src={`/photos/${s}.jpg`} alt="" fill sizes="340px" /></li>)}</ul>)}
          </div>
        ))}
        <p className="cs-end"><EnquireButton className="x-btn x-btn-primary">Book a free consultation <Icon name="arrow" size={18} /></EnquireButton></p>
      </section>
      <SectionStack root=".ar" settle round />
    </ArFx>
  );
}
