import CmsSection from "@/components/cms/CmsSection";
import LegalBody from "@/components/legal/LegalBody";
import { getSiteSettings } from "@/lib/cms";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({ title: "Cookies", description: "What the Nick Kelly Fitness website stores in your browser: no advertising or analytics cookies, and how that would change.", path: "/cookies" });
export const generateMetadata = () => pageMetadata("/cookies", fallbackMeta);

export default async function Cookies() {
  // the contact email is the one set in Settings → Contact (R27)
  const email = (await getSiteSettings())?.contact?.email || "";
  return (
    <CmsSection names={["legal-cookies"]}>
      <div className="stk">
        <PageSeo path="/cookies" />
        <LegalBody page="cookies" email={email} />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
