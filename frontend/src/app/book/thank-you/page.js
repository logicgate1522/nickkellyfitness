import Image from "next/image";
import { Suspense } from "react";
import Link from "next/link";
import "../../book-fit.css";
import HeardFrom from "@/components/HeardFrom";
import Icon from "@/components/Icon";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ title: "Thank you", description: "Your consultation request has been received.", path: "/book/thank-you" }), robots: { index: false, follow: false } };

const next = [
  ["Nick reads your request", "Every enquiry is read by Nick himself, not a call centre."],
  ["He gets in touch", "By your chosen method, to arrange a free 15-minute conversation."],
  ["You decide", "No obligation. If it feels right, you plan your first session together."],
];

async function Content({ searchParams }) {
  const q = await searchParams;
  const one = (v) => (typeof v === "string" ? v.slice(0, 60) : "");
  const name = one(q.name);
  const method = one(q.method).toLowerCase() || "phone";
  return (
    <div className="stk">
      <section className="bf-sec ty2">
        <div className="bk ty2-card">
          <aside className="ty2-nick">
            <Image src="/images/nick-hero-cutout.png" alt="Nick Kelly, private personal trainer" width={112} height={112} priority />
            <p><b>Nick Kelly</b>Private personal trainer. Comes to your home or garden across Axminster &amp; East Devon, or coaches you online.</p>
            <div className="ty2-facts">
              <p><b>23 years coaching</b>Since 2003, including ten in Dubai</p>
              <p><b>Built for over 40s</b>Calm, private, one-to-one</p>
            </div>
          </aside>
          <div className="ty2-main">
            <span className="ty-tick" aria-hidden="true"><Icon name="check" size={34} /></span>
            <h1>{`Thank you${name ? `, ${name}` : ""}.`}</h1>
            <p className="ty2-lead">Nick will contact you by {method} to arrange your free 15-minute call.</p>
            <ol className="ty2-steps">
              {next.map(([t, d], i) => <li key={t}><b>{i + 1}</b><span><strong>{t}</strong>{d}</span></li>)}
            </ol>
            <HeardFrom name={name} />
            <div className="ty-actions">
              <Link className="x-btn x-btn-primary" href="/">Back to home <Icon name="arrow" size={18} /></Link>
              <Link className="x-btn x-btn-outline-dark" href="/blog">Read the blog</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ThankYou({ searchParams }) {
  return (
    <Suspense fallback={null}>
      <Content searchParams={searchParams} />
    </Suspense>
  );
}
