"use client";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { useCms } from "@/components/cms/useCms";
import Icon from "../Icon";
import { CTA } from "@/lib/cta";
import { PROGRAMMES, programmesDefaults } from "@/lib/blocks/programmes";
import { useSharedBlock } from "@/lib/sharedBlock";
import { site } from "@/lib/site";
import HeroFit from "./HeroFit";
import HeroFx from "../motion/HeroFx";

/* The home hero: block "home-hero" (every word, the photo, the years and the Google rating: R26, the owner's
   own published claims, kept exactly). The price cards and "Plans from … a month" read the shared
   "programmes" block display-only (the programme cards further down the page edit it), so a price is typed in
   one place only. */
export const HOME_HERO = "home-hero";

export const homeHeroDefaults = {
  photo: "/images/nick-hero-beanie.png",
  photoAlt: "Nick Kelly, home personal trainer in Axminster, East Devon",
  years: "23",
  chipText: "years coaching",
  hi: "Hi, I'm Nick Kelly",
  title1: "Personal training",
  title2: "at your location",
  pillars: ["Fitness", "Mindset", "Wellbeing"],
  lead: "Private personal training, partner training and small group coaching, built around your lifestyle. I bring the training to you.",
  geo: "Based in Axminster, covering East Devon and Exeter",
  yearsLabel: "Years coaching",
  rating: String(site.google.rating),
  reviews: `from ${site.google.count} Google reviews`,
  googleHref: site.google.url,
  cta: CTA,
  plansFrom: "Plans from",
  plansMonth: "a month",
  assure: ["I come to you", "I bring all the equipment", "Free 15-minute consultation"],
  plansTitle: "Private coaching programmes",
  seeAll: "See all",
  seeAllMore: "programmes and partner prices",
  popular: "Most popular",
  perMonth: "/mo",
  ethosTitle: "My philosophy",
  ethos: [
    { title: "Fitness", text: "Strength, mobility and stamina, built around you." },
    { title: "Mindset", text: "Confidence and habits that last." },
    { title: "Wellbeing", text: "Energy, sleep and recovery, every day." },
  ],
  goals: ["Strong for the years ahead", "Moving without pain", "A healthy weight", "Confidence again"],
};

// Editing only: words that are one run of text for visitors stay one flex item while they are edited.
const Run = ({ on, children }) => (on ? <span>{children}</span> : children);

// One idea, instantly clear: private home personal training in Axminster and East Devon. I am the picture;
// the kettlebell clip, the years chip and the booking card each sit in their own space around me.
export default function Hero() {
  const { data, hidden, E, editButton, editMode } = useCms(HOME_HERO, homeHeroDefaults, { label: "Home hero" });
  const prices = useSharedBlock(PROGRAMMES, programmesDefaults);
  if (hidden) return null;
  const one = prices.modes.find((m) => m.id === "one") || prices.modes[0] || {};
  const plans = one.plans || [];
  return (
    <HeroFx className="nh">
      {editButton}
      <HeroFit />
      <div className="nh-media">
        <Image className="nh-photo" src={data.photo} alt={data.photoAlt} fill priority quality={80} sizes="100vw" />
        <E.Image path="photo" />
        <div className="nh-chip"><strong><E.Text path="years" /></strong> <E.Text path="chipText" /></div>
      </div>

      <div className="wrap nh-grid">
        <div className="nh-copy">
          <p className="nh-hi"><E.Text path="hi" /></p>
          <h1>
            <span style={{ "--i": 0 }}><E.Text path="title1" /></span>
            <span style={{ "--i": 1 }}><E.Text path="title2" /></span>
          </h1>
          <p className="nh-pillars">
            {data.pillars.map((t, i) => (
              <Fragment key={i}>{i > 0 ? <> <i /> </> : null}<E.Text path={`pillars.${i}`} /><E.Item path="pillars" index={i} /></Fragment>
            ))}
            <E.Add path="pillars" label="Add pillar" />
          </p>
          <p className="nh-lead"><E.Text path="lead" /></p>
          <p className="nh-geo"><E.Text path="geo" /></p>
          <div className="nh-stats" aria-hidden="false">
            <p><strong><E.Text path="years" /></strong><span><E.Text path="yearsLabel" /></span></p>
            <a href={data.googleHref} target="_blank" rel="noopener noreferrer"><Icon name="star" size={20} /><strong><E.Text path="rating" /></strong><span><E.Text path="reviews" /></span><E.Link path="googleHref" /></a>
          </div>
          <div className="nh-cta">
            <Link className="x-btn x-btn-call" href="/book" data-magnetic><E.Text path="cta" /> <Icon name="arrow" size={18} /></Link>
            <p className="nh-sub"><a href={data.googleHref} target="_blank" rel="noopener noreferrer"><Icon name="star" size={18} /> <Run on={editMode}><E.Text path="rating" /> <E.Text path="reviews" /></Run></a></p>
            <p className="nh-plans-line"><Link href="/packages"><Run on={editMode}><E.Text path="plansFrom" /> {plans[2]?.monthly} <E.Text path="plansMonth" /></Run> <Icon name="arrow" size={16} /></Link></p>
          </div>
        </div>
        <ul className="nh-assure">
          {data.assure.map((t, i) => <li key={i}><E.Text path={`assure.${i}`} /><E.Item path="assure" index={i} /></li>)}
          <E.Add path="assure" label="Add promise" />
        </ul>
        <div className="nh-plans">
          <p className="nh-plans-h"><b><E.Text path="plansTitle" /></b><Link href="/packages"><E.Text path="seeAll" /><span className="nh-more"> <E.Text path="seeAllMore" /></span></Link></p>
          <ul>
            {prices.programmes.map((p, i) => (
              <li key={i} data-n={i}>
                <Link href="/packages">
                  {i === 1 && <em><E.Text path="popular" /></em>}
                  <b>{p.name} {p.num}</b>
                  <span>{p.term}</span>
                  <strong>{plans[i]?.monthly}<small>{Number(p.months) === 1 ? "" : <E.Text path="perMonth" />}</small></strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="nh-form nh-ethos">
          <p className="nh-ethos-h"><E.Text path="ethosTitle" /></p>
          <ul>
            {data.ethos.map((e, i) => (
              <li key={i}><em>{String(i + 1).padStart(2, "0")}</em><b><E.Text path={`ethos.${i}.title`} /></b><span><E.Text path={`ethos.${i}.text`} /></span><E.Item path="ethos" index={i} /></li>
            ))}
            <E.Add path="ethos" label="Add value" />
          </ul>
          <p className="nh-goals">
            {data.goals.map((g, i) => <span key={i}><E.Text path={`goals.${i}`} /><E.Item path="goals" index={i} /></span>)}
            <E.Add path="goals" label="Add goal" />
          </p>
        </div>
      </div>
    </HeroFx>
  );
}
