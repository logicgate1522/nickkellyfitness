import { Suspense } from "react";
import Wizard from "@/components/Wizard";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book a Free Consultation",
  description: "Request a free, no-obligation consultation with Nick Kelly in three quick steps. In person or online.",
  path: "/book",
});

async function Prefilled({ searchParams }) {
  const q = await searchParams;
  const one = (v) => (typeof v === "string" ? v.slice(0, 80) : "");
  return <Wizard train={one(q.train)} goal={one(q.goal)} town={one(q.town)} service={one(q.service)} />;
}

export default function Book({ searchParams }) {
  return (
    <div className="wrap book-wrap">
      <h1 className="eyebrow">Book a free consultation</h1>
      <div className="wizard-card">
        <Suspense fallback={<Wizard />}>
          <Prefilled searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
