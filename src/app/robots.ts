import type { MetadataRoute } from "next";
import { SITE } from "@/data/site-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/crm"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
