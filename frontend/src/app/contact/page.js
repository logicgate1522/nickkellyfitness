import CmsSection from "@/components/cms/CmsSection";
import ContactBody from "@/components/pages/ContactBody";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({
  title: "Contact Nick Kelly, Home Personal Trainer",
  description: "Contact Nick Kelly, home personal trainer in Axminster. He comes to your home across East Devon, West Dorset and Somerset, and coaches online.",
  path: "/contact",
});
export const generateMetadata = () => pageMetadata("/contact", fallbackMeta);

export default function Contact() {
  return (
    <CmsSection names={["contact-page"]}>
      <div className="stk">
        <PageSeo path="/contact" />
        <ContactBody />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
