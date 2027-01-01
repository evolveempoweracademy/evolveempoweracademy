import type { NextConfig } from "next";

const legacyCourseRedirects = [
  "personality-development",
  "leadership-skills",
  "spoken-english",
  "interview-preparation",
  "group-discussion",
  "cabin-crew-training",
  "grooming",
  "soft-skill-training",
  "garbh-sanskar",
].map((slug) => ({
  source: `/${slug}`,
  destination: `/courses/${slug}`,
  permanent: true,
}));

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...legacyCourseRedirects,
      {
        source: "/why-choose-me",
        destination: "/about#why-choose-us",
        permanent: true,
      },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
