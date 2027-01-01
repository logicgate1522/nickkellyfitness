"use client";

import Image from "next/image";
import Link from "next/link";

import { useCms } from "@/components/cms/useCms";
import HeardFrom from "@/components/HeardFrom";
import Icon from "@/components/Icon";

// /book/thank-you (noindex): block "thank-you". The visitor's own name and reply method come from the address.
const defaults = {
  image: "/images/nick-hero-cutout.png",
  imageAlt: "Nick Kelly, home personal trainer",
  nickName: "Nick Kelly",
  nickText: "Home personal trainer. I come to your home or garden across Axminster & East Devon, or coach you online.",
  facts: [
    { title: "23 years coaching", text: "Since 2003, including ten in Dubai" },
    { title: "Built for over 40s", text: "Calm, private, one-to-one" },
  ],
  thanks: "Thank you",
  leadA: "I will contact you by",
  leadB: "to arrange your free 15-minute call.",
  next: [
    { title: "I read your request", text: "Every enquiry is read by me, not a call centre." },
    { title: "I get in touch", text: "By your chosen method, to arrange a free 15-minute conversation." },
    { title: "You decide", text: "No obligation. If it feels right, you plan your first session together." },
  ],
  hfQuestion: "How did you hear about us?",
  hfOptional: "Optional",
  hfThanks: "Thanks, noted:",
  hfChange: "Tap another to change.",
  home: "Back to home",
  homeHref: "/",
  blog: "Read the blog",
  blogHref: "/blog",
};

export default function ThankYouBody({ name, method, form, eventId }) {
  const { data, hidden, E, editButton } = useCms("thank-you", defaults, { label: "Thank-you page" });
  if (hidden) return null;
  return (
    <div className="stk">
      {editButton}
      <section className="bf-sec ty2">
        <div className="bk ty2-card">
          <aside className="ty2-nick">
            <Image src={data.image} alt={data.imageAlt} width={112} height={112} priority />
            <E.Image path="image" />
            <p><b><E.Text path="nickName" /></b><E.Text path="nickText" /></p>
            <div className="ty2-facts">
              {data.facts.map((f, i) => <p key={i}><b><E.Text path={`facts.${i}.title`} /></b><E.Text path={`facts.${i}.text`} /><E.Item path="facts" index={i} /></p>)}
              <E.Add path="facts" label="Add fact" />
            </div>
          </aside>
          <div className="ty2-main">
            <span className="ty-tick" aria-hidden="true"><Icon name="check" size={34} /></span>
            <h1><E.Text path="thanks" />{`${name ? `, ${name}` : ""}.`}</h1>
            <p className="ty2-lead"><E.Text path="leadA" /> {method} <E.Text path="leadB" /></p>
            <ol className="ty2-steps">
              {data.next.map((n, i) => <li key={i}><b>{i + 1}</b><span><strong><E.Text path={`next.${i}.title`} /></strong><E.Text path={`next.${i}.text`} /></span><E.Item path="next" index={i} /></li>)}
              <E.Add path="next" label="Add step" />
            </ol>
            <HeardFrom data={{ ...data, E }} form={form} eventId={eventId} />
            <div className="ty-actions">
              <Link className="x-btn x-btn-primary" href={data.homeHref}><E.Text path="home" /><E.Link path="homeHref" /> <Icon name="arrow" size={18} /></Link>
              <Link className="x-btn x-btn-outline-dark" href={data.blogHref}><E.Text path="blog" /><E.Link path="blogHref" /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
