import { Manrope, Poppins } from "next/font/google";
import { Suspense } from "react";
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
import { CloseOnNavigate, EnquiryProvider } from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import FontSwitch from "@/components/FontSwitch";
import MobileBar from "@/components/MobileBar";
import ScrollProgress from "@/components/ScrollProgress";
import { JsonLd } from "@/components/sections";
import { businessSchema } from "@/lib/seo";
import { defaultAccent } from "@/lib/accents";
import { site } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap", preload: false });

// Applies the saved typeface before first paint so the page never flashes the other one.
const fontScript = `try{var d=document.documentElement,f=localStorage.getItem("nk-font");if(f==="poppins"||f==="manrope")d.dataset.font=f}catch(e){}`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Home Personal Trainer in East Devon: Nick Comes to You | Nick Kelly Fitness",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${poppins.variable}`} data-font="manrope" data-accent={defaultAccent} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: fontScript }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <EnquiryProvider>
          <ScrollProgress />
          <FontSwitch />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Suspense><MobileBar /></Suspense>
          <Suspense><CloseOnNavigate /></Suspense>
        </EnquiryProvider>
        <JsonLd data={businessSchema} />
      </body>
    </html>
  );
}
