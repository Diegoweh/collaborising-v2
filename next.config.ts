import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Keep old Squarespace URLs working.
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/focus", destination: "/programs", permanent: true },
      { source: "/focus/financial-freedom", destination: "/programs#financial", permanent: true },
      { source: "/focus/spiritual-alignment", destination: "/programs#spiritual", permanent: true },
      { source: "/focus/renewal-and-support", destination: "/programs#renewal", permanent: true },
      { source: "/focus/advocacy", destination: "/leadership#advocacy", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
  partialPrefetching: true,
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
