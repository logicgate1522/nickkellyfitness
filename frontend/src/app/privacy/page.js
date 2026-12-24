import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import SectionStack from "@/components/motion/SectionStack";

export const metadata = pageMeta({ title: "Privacy", description: "How Nick Kelly Fitness handles the details you send in an enquiry.", path: "/privacy" });

export default function Privacy() {
  return (
    <div className="stk">
      <section className="section">
        <div className="wrap narrow prose">
          <h1>Privacy notice</h1>
          <p className="notice" style={{ marginTop: "1.5rem" }}>Draft for review. This must be checked against how enquiries are actually stored before the website goes live.</p>
          <h2>Who we are</h2>
          <p>Nick Kelly Fitness, Axminster, Devon. Contact: {site.email}.</p>
          <h2>What we collect</h2>
          <p>The details you choose to give in an enquiry: first name, phone number or email, town or postcode, training preference, goal, and the page you enquired from. We don&apos;t ask for medical information.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <h2>Why, and on what basis</h2>
          <p>To reply to you and arrange coaching you have asked about, which is a step taken at your request before any agreement, and our legitimate interest in running the business.</p>
          <h2>Sharing and keeping</h2>
          <p>Your details are not sold. They are kept only as long as needed to handle your enquiry and any coaching that follows.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <h2>Cookies and tracking</h2>
          <p>This version of the website sets no advertising or analytics cookies. If that changes, you will be asked for consent first.</p>
          <h2>Your rights</h2>
          <p>You can ask to see, correct or delete your information, or object to its use. You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).</p>
        </div>
      </section>
      <SectionStack root=".stk" settle round flow />
    </div>
  );
}
