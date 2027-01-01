import CmsSection from "@/components/cms/CmsSection";
import LegalBody from "@/components/legal/LegalBody";
import { getSiteSettings } from "@/lib/cms";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({ title: "Terms of Coaching", description: "Terms of coaching with Nick Kelly Fitness: booking and payment, 24 hours' notice to cancel a session, health and safety, and what results to expect.", path: "/terms" });
export const generateMetadata = () => pageMetadata("/terms", fallbackMeta);

export default async function Terms() {
  // the contact email is the one set in Settings → Contact (R27)
  const email = (await getSiteSettings())?.contact?.email || "";
  return (
    <CmsSection names={["legal-terms"]}>
      <div className="stk">
        <PageSeo path="/terms" />
        <LegalBody page="terms" email={email} />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
