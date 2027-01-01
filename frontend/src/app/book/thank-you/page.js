import "../../book-fit.css";
import CmsSection from "@/components/cms/CmsSection";
import ThankYouBody from "@/components/pages/ThankYouBody";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const fallbackMeta = { ...pageMeta({ title: "Thank you", description: "Your consultation request has been received.", path: "/book/thank-you" }), robots: { index: false, follow: false } };
// A confirmation page is never indexed, whatever the SEO record says.
export const generateMetadata = async () => ({ ...(await pageMetadata("/book/thank-you", fallbackMeta)), robots: { index: false, follow: false } });

export default async function ThankYou({ searchParams }) {
  const q = await searchParams;
  const one = (v) => (typeof v === "string" ? v.slice(0, 60) : "");
  const form = ["enquiry", "callback"].includes(one(q.form)) ? one(q.form) : "enquiry";
  return (
    <CmsSection names={["thank-you"]}>
      <PageSeo path="/book/thank-you" />
      <ThankYouBody name={one(q.name)} method={one(q.method).toLowerCase() || "phone"} form={form} eventId={one(q.event)} />
    </CmsSection>
  );
}
