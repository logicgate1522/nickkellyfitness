import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({ title: "Cookies", description: "What the Nick Kelly Fitness website stores in your browser: no advertising or analytics cookies, and how that would change.", path: "/cookies" });

export default function Cookies() {
  return (
    <div className="stk">
      <section className="section">
        <div className="wrap narrow prose">
          <h1>Cookies</h1>
          <p className="notice" style={{ marginTop: "1.5rem" }}>Draft for review. Update this page before adding analytics or advertising tools.</p>
          <h2>What this website stores</h2>
          <p>This version of the website sets no advertising or analytics cookies.</p>
          <p>While the design is being reviewed, a font and colour comparison tool may save your choice in your browser&apos;s local storage. It is not used to identify you.</p>
          <h2>Other services</h2>
          <p>Links to Google, Instagram, Facebook and LinkedIn take you to those services, which have their own cookie policies.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <h2>Your choice</h2>
          <p>You can clear stored data in your browser settings at any time. See also the <Link href="/privacy">privacy notice</Link>.</p>
        </div>
      </section>
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
