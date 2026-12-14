import Reveal from "@/components/Reveal";
import { FinalCta, JsonLd, PageHero, SectionHead } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Nick Kelly | 23 Years' Coaching, 10 in Dubai",
  description: "Meet Nick Kelly: private personal trainer since 2003, ten years in Dubai, now coaching over-40s from Axminster and online.",
  path: "/about-nick",
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nick Kelly",
  jobTitle: "Private personal trainer",
  image: `${site.url}/images/nick-kelly.jpg`,
  url: `${site.url}/about-nick`,
  worksFor: { "@id": `${site.url}/#business` },
};

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[["About Nick", "/about-nick"]]}
        eyebrow="About Nick"
        title="Experience isn't a number. It's judgement."
        lead="Twenty-three years of knowing when to push, when to adapt, and when someone is capable of more than they believe."
        image="/images/nick-portrait.jpg"
        alt="Portrait of Nick Kelly"
        cta="Talk to Nick"
      />
      <JsonLd data={person} />
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <SectionHead eyebrow="The journey" title="From 2003 to your front door." />
            <ol className="timeline">
              {[["2003", "Coaching begins", "The start of more than two decades of hands-on coaching."], ["Ten years", "Private coaching in Dubai", "Working with private clients where discretion and exceptional standards were expected."], ["Today", "Axminster and the South West", "Bringing that experience to homes across East Devon, West Dorset and South Somerset."], ["Next", "Online, wherever you are", "The same coaching for clients beyond the local area."]].map(([when, what, text]) => (
                <Reveal as="li" key={when}><strong>{when}</strong><h3>{what}</h3><p>{text}</p></Reveal>
              ))}
            </ol>
          </div>
          <Reveal className="prose">
            <h2>Why over-40s</h2>
            <p>As I&apos;m approaching 50 myself, I know that staying fit and active becomes more important as we get older. We all get the odd ache and pain, and none of us want to lose our strength, mobility or independence as the years go by.</p>
            <p>Personal training isn&apos;t just for younger people or those who are already in great shape. It&apos;s about looking after yourself, keeping your body moving and making sure you&apos;re able to enjoy life to the fullest.</p>
            <h2 id="philosophy">Coaching philosophy</h2>
            <p>There is no standard Nick Kelly Fitness programme, because there is no standard client. I make the programme fit you.</p>
            <ul className="numbered">
              <li>Fitness: strength, mobility and stamina you can use.</li>
              <li>Mindset: patient progress and confidence, not punishment.</li>
              <li>Wellbeing: sleep, energy, routine and enjoying your life.</li>
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="section section-soft">
        <div className="wrap">
          <SectionHead eyebrow="What you can expect" title="Professional, private, personal." />
          <div className="cards">
            {[["Discretion", "Your goals and history stay between us."], ["Preparation", "Every session is planned before I arrive."], ["Honesty", "If something isn't right for you, I'll say so."], ["Continuity", "You work with me, not whoever's on shift."]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 80}><div className="card"><h3>{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCta title="Meet me on a free 15-minute call." />
    </>
  );
}
