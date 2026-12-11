import type { MetadataRoute } from "next";
import { siteUrl as site } from "@/lib/site";

/** Per-company pages and CVs are private links: never crawled, never listed. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/for/", "/cv/", "/api/"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
