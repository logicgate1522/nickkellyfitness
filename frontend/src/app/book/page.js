import { Suspense } from "react";
import Wizard from "@/components/Wizard";
import { pageMeta } from "@/lib/seo";
import "../book-fit.css";

export const metadata = pageMeta({
  title: "Book a Free Home Personal Training Consultation",
  description: "Request a free, no-obligation consultation with Nick Kelly in two quick steps. Nick comes to your home, or coaches you online.",
  path: "/book",
});

async function Prefilled({ searchParams }) {
  const q = await searchParams;
  const one = (v) => (typeof v === "string" ? v.slice(0, 80) : "");
  return <Wizard heading="h1" layout="page" train={one(q.train)} service={one(q.service)} town={one(q.town)} goal={one(q.goal)} feeling={one(q.feeling)} />;
}

export default function Book({ searchParams }) {
  return (
    <div className="stk">
      <section className="bf-sec">
        <Suspense fallback={<Wizard heading="h1" layout="page" />}>
          <Prefilled searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}
