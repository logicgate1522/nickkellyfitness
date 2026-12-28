// Town pages keep the previous website's /personal-trainer-<town> addresses.
import { hubFor, places, towns } from "./src/lib/areas.js";

const slugs = Object.keys(towns);
const oldArticle = "how-to-choose-a-personal-fitness-coach-near-me-key-questions-to-ask-before-you-book";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    agentFeedback: true,
  },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 80] },
  cacheComponents: true,
  partialPrefetching: true,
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
