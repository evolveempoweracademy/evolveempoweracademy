import type { MetadataRoute } from "next";
import { COURSES, SITE } from "@/data/site-data";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/courses",
    "/career-readiness-centre",
    "/about",
    "/testimonials",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: absoluteUrl(route || "/"),
    changeFrequency:
      route === "/privacy-policy" || route === "/terms-and-conditions"
        ? ("yearly" as const)
        : ("weekly" as const),
    priority:
      route === ""
        ? 1
        : route === "/privacy-policy" || route === "/terms-and-conditions"
        ? 0.4
        : 0.85,
  }));

  const courseRoutes = COURSES.map((course) => ({
    url: `${SITE.url}/courses/${course.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...courseRoutes];
}
