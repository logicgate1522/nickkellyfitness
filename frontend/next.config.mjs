// Town pages keep the previous website's /personal-trainer-<town> addresses.
import { hubFor, places, towns } from "./src/lib/areas.js";

const slugs = Object.keys(towns);

// CMS uploads (the image library) are served by the backend: next/image and bgImage() optimise them.
const apiOrigin = new URL((process.env.NEXT_PUBLIC_API_URL || "http://localhost:8040/cms").replace(/\/+$/, ""));
const mediaHosts = [
  { protocol: apiOrigin.protocol.replace(":", ""), hostname: apiOrigin.hostname, ...(apiOrigin.port ? { port: apiOrigin.port } : {}), pathname: "/media/**" },
  { protocol: "https", hostname: "api.nickkellyfitness.com", pathname: "/media/**" },
];
const oldArticle = "how-to-choose-a-personal-fitness-coach-near-me-key-questions-to-ask-before-you-book";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    agentFeedback: true,
  },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 80], remotePatterns: mediaHosts },
  // Cache Components is off: the CMS kit reads published content with tagged, time-based fetch caching (ISR) and the
  // backend's signed webhook revalidates those tags (app/api/revalidate). See the integration report.
  async redirects() {
    return [
      ...slugs.map((t) => ({ source: `/areas/${t}`, destination: `/personal-trainer-${t}`, permanent: true })),
      // Villages have no page of their own: they are covered through the nearest town.
      ...places.filter((p) => !towns[p.slug]).map((p) => ({ source: `/areas/${p.slug}`, destination: `/personal-trainer-${hubFor(p).slug}`, permanent: true })),
      { source: "/personal-trainer-west-bay", destination: "/personal-trainer-bridport", permanent: true },
      { source: "/personal-trainer-wellington", destination: "/personal-trainer-taunton", permanent: true },
      { source: "/personal-trainer-south-petherton", destination: "/personal-trainer-crewkerne", permanent: true },
      { source: "/personal-trainer-weymouth", destination: "/personal-trainer-dorchester", permanent: true },
      { source: "/coaching-programmes", destination: "/packages", permanent: true },
      { source: "/blog/Fitness-and-aging", destination: "/blog/fitness-after-50", permanent: true },
      { source: `/blog/${oldArticle}`, destination: "/blog/how-to-choose-a-personal-trainer", permanent: true },
      { source: "/online-coaching", destination: "/online-personal-training", permanent: true },
    ];
  },
  async rewrites() {
    return slugs.map((t) => ({ source: `/personal-trainer-${t}`, destination: `/areas/${t}` }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
