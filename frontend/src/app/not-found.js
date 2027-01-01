import CmsSection from "@/components/cms/CmsSection";
import DraftPreview from "@/components/cms/DraftPreview";
import NotFoundBody from "@/components/legal/NotFoundBody";

// A signed-in admin may be opening a CMS page or article that is still a draft: DraftPreview shows it, fully
// editable; everyone else gets the normal 404.
export default function NotFound() {
  return (
    <CmsSection names={["not-found"]}>
      <DraftPreview>
        <NotFoundBody />
      </DraftPreview>
    </CmsSection>
  );
}
