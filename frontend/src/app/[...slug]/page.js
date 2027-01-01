import DynamicContentPage, { dynamicPageMetadata } from "@/components/dynamic/DynamicContentPage";
import CmsSection from "@/components/cms/CmsSection";
import ServiceBody from "@/components/service/ServiceBody";
import { FinalCta, JsonLd, Steps } from "@/components/sections";
import { services } from "@/lib/content";
import { pageMeta, serviceSchema } from "@/lib/schema";
import PageSeo from "@/components/seo/PageSeo";
import { pageMetadata } from "@/lib/seo";

import SectionStack from "@/components/motion/SectionStack";


// One segment that names a service: that service's page. Anything else: a CMS page made in Dashboard → Pages
// (DynamicContentPage: published -> rendered, otherwise 404; admins preview drafts on the 404).
export const dynamicParams = true;

export function generateStaticParams() {
  return Object.keys(services).map((service) => ({ slug: [service] }));
}

const serviceOf = (slug) => (slug.length === 1 && services[slug[0]] ? slug[0] : null);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceOf(slug);
  if (!service) return dynamicPageMetadata(slug.join("/"));
  const s = services[service];
  return pageMetadata(`/${service}`, pageMeta({ title: s.title, description: s.description, path: `/${service}` }));
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = serviceOf(slug);
  if (!service) return <DynamicContentPage path={slug.join("/")} />;
  const s = services[service];
  const clips = ["bands", "jetty", "bandpull", "kettlebell"];
  const video = clips[Object.keys(services).indexOf(service) % clips.length];

  return (
    <CmsSection names={[`service-${service}`, "credentials", "photo-band", "steps", "final-cta"]}>
      <div className="stk">
        <PageSeo path={`/${service}`} />
        <JsonLd data={serviceSchema(s.name, s.description, `/${service}`)} />
        <ServiceBody slug={service} video={video} />
        <Steps />
        <FinalCta train="home" service={s.name} />
        <SectionStack root=".stk" settle round flow />
      </div>
    </CmsSection>
  );
}
