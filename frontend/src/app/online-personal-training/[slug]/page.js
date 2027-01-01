import { notFound } from "next/navigation";
import CmsSection from "@/components/cms/CmsSection";
import DynamicPageAdmin from "@/components/dynamic/DynamicPageAdmin";
import DynamicPageRenderer from "@/components/dynamic/DynamicPageRenderer";
import OnlineServicePage from "@/components/online/OnlineServicePage";
import { FinalCta, JsonLd } from "@/components/sections";
import { onlineBlock, onlineFinalCta } from "@/lib/blocks/online";
import { breadcrumbSchema, pageMeta, serviceSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";
import { getContentPage } from "@/lib/cms";
import { getOnlineService, getOnlineServices, ONLINE_PREFIX } from "@/lib/siteIndex";

/* The "online" collection's entries (CMS ContentPages under online-personal-training/<slug>; lib/content.js is the
   seed while the CMS has none). The page is this site's template, drawn from the entry's fields and its own copy
   block (online-<slug>); the entry's CMS section (the long-form part) follows "How it works" and is edited in place
   through the kit. Existing entries are built in advance; a new one renders on its first visit. A draft is a 404
   (admins preview it there, components/cms/DraftPreview.jsx). */
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getOnlineServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = await getOnlineService(slug);
  return s ? pageMetadata(`/${ONLINE_PREFIX}/${slug}`, pageMeta({ title: s.title, description: s.description, path: `/${ONLINE_PREFIX}/${slug}` })) : {};
}

export default async function OnlineService({ params }) {
  const { slug } = await params;
  const all = await getOnlineServices();
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const path = `/${ONLINE_PREFIX}/${slug}`;
  // "More online coaching": the other entries, then in-person training
  const others = [...all.filter((x) => x.slug !== slug).map((x) => ({ name: x.name, href: `/${ONLINE_PREFIX}/${x.slug}` })), { name: "In-person private training", href: "/private-personal-training" }];
  // the closing call to action: its own block per wording ("Be the first to hear." / "Ready when you are.")
  const final = onlineFinalCta(s);
  const page = s.cms ? await getContentPage(s.path) : null;

  return (
    <CmsSection names={[onlineBlock(slug), final.block]}>
      <div className="on">
        <PageSeo path={path} />
        <JsonLd data={breadcrumbSchema([["Online coaching", `/${ONLINE_PREFIX}`], [s.name, path]])} />
        {!s.upcoming && <JsonLd data={serviceSchema(s.name, s.description, path, "Worldwide")} />}
        <OnlineServicePage slug={slug} facts={s} others={others} />
        {page ? (
          <DynamicPageAdmin kind="content" hostKey={s.path}>
            <DynamicPageRenderer sections={page.sections || []} />
          </DynamicPageAdmin>
        ) : null}
        <FinalCta block={final.block} overrides={final.overrides} train={s.train} service={s.name} />
      </div>
    </CmsSection>
  );
}
