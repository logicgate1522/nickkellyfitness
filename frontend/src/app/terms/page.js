import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({ title: "Terms of Coaching", description: "Cancellation, payment and safety terms for coaching with Nick Kelly Fitness.", path: "/terms" });

export default function Terms() {
  return (
    <div className="stk">
      <section className="section">
        <div className="wrap narrow prose">
          <h1>Terms of coaching</h1>
          <p className="notice" style={{ marginTop: "1.5rem" }}>Draft for review. Nick must check these terms before the website goes live.</p>
          <h2>Who we are</h2>
          <p>Nick Kelly Fitness, Axminster, Devon. Contact: {site.email}.</p>
          <h2>Booking and payment</h2>
          <p>Nick will talk you through the cost of your programme on your free consultation, before you agree to anything.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <h2>Cancellations and refunds</h2>
          <p>Please give at least 24 hours&apos; notice to cancel a session. Packages are non-refundable. This does not affect your statutory rights.</p>
          <h2>Health and safety</h2>
          <p>If you have a health condition, injury or concern, speak to your GP before starting, and tell Nick privately so that sessions can be adapted. Stop and say so if anything feels wrong.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <h2>Results</h2>
          <p>Results vary with each person&apos;s circumstances and commitment, and are never guaranteed.</p>
        </div>
      </section>
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
