// URLs from the previous website, preserved with permanent redirects.
const towns = ["dorchester", "bridport", "lyme-regis", "honiton", "axminster", "seaton", "sidmouth"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  images: { formats: ["image/avif", "image/webp"] },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      ...towns.map((t) => ({ source: `/personal-trainer-${t}`, destination: `/areas/${t}`, permanent: true })),
      { source: "/personal-trainer-weymouth", destination: "/areas/dorchester", permanent: true },
      { source: "/packages", destination: "/coaching-programmes", permanent: true },
      { source: "/online-coaching", destination: "/online-personal-training", permanent: true },
    ];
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
