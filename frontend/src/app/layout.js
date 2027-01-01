import { Poppins } from "next/font/google";
import { Suspense } from "react";
import SiteFrame from "@/components/SiteFrame";
import "./globals.css";
import "./kit.css";
import "./home.css";
import "./inner.css";
import "./studio.css";
import "./book.css";
import "./hero.css";
import "./steps.css";
import "./comes.css";
import "./explorer.css";
import "./services.css";
import "./journey.css";
import "./private.css";
import "./online.css";
import "./about.css";
import "./programmes.css";
import "./blog.css";
import "./areas.css";
import "./towns.css";
import "./bridges.css";
import "./stories.css";
import "./proof.css";
import "./footer.css";
import "./fit.css";
import "./areamenu.css";
import "./village.css";
import "./town.css";
import "./medium.css";
import "./hero-compact.css";
import "./sf-phone.css";
import "./nc-phone.css";
import "./svc-phone.css";
import "./ex-compact.css";
import "./st-phone.css";
import "./plan-phone.css";
import "./ask-phone.css";
import "./end-phone.css";
import "./rd-phone.css";
import "./reach-compact.css";
import "./pt-ask.css";
import "./pt-round.css";
import "./online-live.css";
import "./online-choose.css";
import "./online-room.css";
import "./pg-small.css";
import "./pr-premium.css";
import "./about-legacy.css";
import "./about-hero-film.css";
import "./client-stories-mobile.css";
import "./region-page.css";
import "./blog-article-longform.css";
import "./hero-prestige.css";
import "./home-phone-v2.css";
import "./cms.css";
import { AdminProvider } from "@/components/cms/AdminProvider";
import { AdminBarGate } from "@/components/cms/AdminGates";
import CmsSection from "@/components/cms/CmsSection";
import SiteLook from "@/components/cms/SiteLook";
import Analytics, { GtmNoScript, HeadTags } from "@/components/seo/Analytics";
import JsonLd from "@/components/seo/JsonLd";
import WebVitals from "@/components/seo/WebVitals";
import { CloseOnNavigate, EnquiryProvider } from "@/components/Enquiry";
import { SiteContactProvider } from "@/components/SiteContact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import ScrollProgress from "@/components/ScrollProgress";
import { getSiteSettings } from "@/lib/cms";
import { businessSchema } from "@/lib/schema";
import { defaultAccent } from "@/lib/accents";
import { verificationFrom } from "@/lib/seo";
import { site } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });

// Site-wide blocks (R5: all shared). Every page's own blocks are listed by the page.
const CHROME = ["site-look", "header", "footer", "mobile-bar", "form-enquiry", "testimonials"];

// Site identity and defaults come from Settings (settings/site/); the original metadata is the fallback (R9).
export async function generateMetadata() {
  const settings = await getSiteSettings();
  const seo = settings.seoDefaults || {};
  const title = seo.defaultTitle || "Home Personal Trainer in Axminster & East Devon";
  const image = seo.defaultOgImage ? [{ url: seo.defaultOgImage, width: 1200, height: 630, alt: seo.defaultOgImageAlt || title }] : undefined;
  return {
    metadataBase: new URL(seo.siteUrl || site.url),
    title: { default: title, template: seo.titleTemplate?.includes("%s") ? seo.titleTemplate : `%s | ${site.name}` },
    description: seo.defaultDescription || site.description,
    applicationName: site.name,
    formatDetection: { telephone: false },
    openGraph: { siteName: site.name, locale: seo.locale || "en_GB", type: "website", ...(image ? { images: image } : {}) },
    twitter: { card: seo.twitterCard || "summary_large_image", ...(seo.twitterHandle ? { site: seo.twitterHandle } : {}), ...(image ? { images: [image[0].url] } : {}) },
    ...(seo.robots ? { robots: { index: seo.robots.index !== false, follow: seo.robots.follow !== false } } : {}),
    verification: verificationFrom(settings.verification),
  };
}

export async function generateViewport() {
  const settings = await getSiteSettings();
  return { themeColor: settings.seoDefaults?.themeColor || "#ffffff" };
}

// Any tracking tag set in Settings → Tracking: the visitor needs the consent banner and "Cookie settings" (R32).
const TAGS = ["gtmId", "ga4Id", "googleAdsId", "metaPixelId", "tiktokPixelId", "linkedinPartnerId", "clarityId", "hotjarId"];

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const hasTags = TAGS.some((key) => String(settings.analytics?.[key] || "").trim());
  const lang = (settings.seoDefaults?.locale || "en_GB").replace("_", "-");
  return (
    <html lang={lang} className={poppins.variable} data-font="poppins" data-accent={defaultAccent} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Google tags and consent defaults, before anything else runs (R25, R32). */}
        <HeadTags analytics={settings.analytics} />
      </head>
      <body>
        <GtmNoScript analytics={settings.analytics} />
        <WebVitals />
        <AdminProvider>
          {/* Colours, fonts and spacing chosen by staff (lib/look.json). */}
          <CmsSection names={CHROME}>
            <SiteLook />
            <a className="skip-link" href="#main">Skip to content{/* cms-static: accessibility skip link */}</a>
            <SiteContactProvider contact={settings.contact}>
            <EnquiryProvider>
              <SiteFrame
                before={<><ScrollProgress /><Header /></>}
                after={<>
                  <Footer contact={settings.contact || {}} year={new Date().getFullYear()} consent={hasTags} />
                  <Suspense><MobileBar /></Suspense>
                  <Suspense><CloseOnNavigate /></Suspense>
                </>}
              >
                {children}
              </SiteFrame>
            </EnquiryProvider>
            </SiteContactProvider>
          </CmsSection>
          <AdminBarGate />
          {/* Inside the provider: the cookie banner is editable (R32). */}
          <Analytics analytics={settings.analytics} />
        </AdminProvider>
        <JsonLd data={businessSchema(settings)} />
      </body>
    </html>
  );
}
