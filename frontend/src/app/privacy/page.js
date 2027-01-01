import CmsSection from "@/components/cms/CmsSection";
import LegalBody from "@/components/legal/LegalBody";
import { getSiteSettings } from "@/lib/cms";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({ title: "Privacy", description: "How Nick Kelly Fitness handles the details you send in an enquiry: what is collected, why, how long it is kept and how to see, correct or delete it.", path: "/privacy" });
export const generateMetadata = () => pageMetadata("/privacy", fallbackMeta);

export default async function Privacy() {
  // the contact email is the one set in Settings → Contact (R27)
  const email = (await getSiteSettings())?.contact?.email || "";
  return (
    <CmsSection names={["legal-privacy"]}>
      <div className="stk">
        <PageSeo path="/privacy" />
        <LegalBody page="privacy" email={email} />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
