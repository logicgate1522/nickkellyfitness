import CmsSection from "@/components/cms/CmsSection";
import EquipmentBody from "@/components/pages/EquipmentBody";
import { FinalCta } from "@/components/sections";
import { pageMeta } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

const description = "The equipment I bring to every at-home session: dumbbells, kettlebells, TRX, resistance bands, slam balls, boxing kit and more. Nothing for you to buy or set up.";
import SectionStack from "@/components/motion/SectionStack";

const fallbackMeta = pageMeta({ title: "Home Personal Training Equipment Brought to You", description, path: "/equipment" });
export const generateMetadata = () => pageMetadata("/equipment", fallbackMeta);

export default function Equipment() {
  return (
    <CmsSection names={["equipment-page", "final-cta"]}>
      <div className="stk">
        <PageSeo path="/equipment" />
        <EquipmentBody />
        <FinalCta train="home" />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
