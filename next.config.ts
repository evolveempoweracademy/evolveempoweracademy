import type { NextConfig } from "next";

const legacyCourseRedirects = [
  { source: "/aviation-professional-excellence", destination: "/courses/aviation-professional-excellence" },
  { source: "/hospitality-professional-excellence", destination: "/courses/hospitality-professional-excellence" },
  { source: "/corporate-professional-excellence", destination: "/courses/corporate-professional-excellence" },
  { source: "/professional-readiness-programme-prp", destination: "/courses/professional-readiness-programme-prp" },
  { source: "/personality-excellence-mastery", destination: "/courses/personality-excellence-mastery" },
  { source: "/digital-wellbeing-for-teens", destination: "/courses/digital-wellbeing-for-teens" },
  { source: "/mindfulness-mental-resilience", destination: "/courses/mindfulness-mental-resilience" },
  { source: "/mental-resilience-wellbeing-skills", destination: "/courses/mental-resilience-wellbeing-skills" },
  { source: "/adolescent-self-care-toolkit", destination: "/courses/adolescent-self-care-toolkit" },
  { source: "/cabin-crew-training", destination: "/courses/aviation-professional-excellence" },
  { source: "/personality-development", destination: "/courses/personality-excellence-mastery" },
  { source: "/leadership-skills", destination: "/courses/corporate-professional-excellence" },
  { source: "/spoken-english", destination: "/courses/personality-excellence-mastery" },
  { source: "/interview-preparation", destination: "/courses/professional-readiness-programme-prp" },
  { source: "/group-discussion", destination: "/courses/corporate-professional-excellence" },
  { source: "/grooming", destination: "/courses/hospitality-professional-excellence" },
  { source: "/soft-skill-training", destination: "/courses/corporate-professional-excellence" },
  { source: "/garbh-sanskar", destination: "/courses/mindfulness-mental-resilience" },
  { source: "/courses/cabin-crew-training", destination: "/courses/aviation-professional-excellence" },
  { source: "/courses/personality-development", destination: "/courses/personality-excellence-mastery" },
  { source: "/courses/leadership-skills", destination: "/courses/corporate-professional-excellence" },
  { source: "/courses/spoken-english", destination: "/courses/personality-excellence-mastery" },
  { source: "/courses/interview-preparation", destination: "/courses/professional-readiness-programme-prp" },
  { source: "/courses/group-discussion", destination: "/courses/corporate-professional-excellence" },
  { source: "/courses/grooming", destination: "/courses/hospitality-professional-excellence" },
  { source: "/courses/soft-skill-training", destination: "/courses/corporate-professional-excellence" },
  { source: "/courses/garbh-sanskar", destination: "/courses/mindfulness-mental-resilience" },
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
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
