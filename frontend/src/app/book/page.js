import Wizard from "@/components/Wizard";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import "../book-fit.css";

const fallbackMeta = pageMeta({
  title: "Book a Free Home Personal Training Consultation",
  description: "Request a free, no-obligation consultation with Nick Kelly in two quick steps. Nick comes to your home, or coaches you online.",
  path: "/book",
});
export const generateMetadata = () => pageMetadata("/book", fallbackMeta);

// The booking buttons pass a head start in the address (?train=…&service=…). Read on the server, so the page is one
// request-time render with exactly one <h1> (no Suspense fallback twin, R21).
export default async function Book({ searchParams }) {
  const q = await searchParams;
  const one = (v) => (typeof v === "string" ? v.slice(0, 80) : "");
  return (
    <div className="stk">
      <PageSeo path="/book" />
      <section className="bf-sec">
        <Wizard heading="h1" layout="page" train={one(q.train)} service={one(q.service)} town={one(q.town)} goal={one(q.goal)} feeling={one(q.feeling)} />
      </section>
    </div>
  );
}
