import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { CloseOnNavigate, EnquiryProvider } from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import { JsonLd } from "@/components/sections";
import { businessSchema } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Private Personal Trainer in East Devon | Nick Kelly Fitness",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <EnquiryProvider>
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
