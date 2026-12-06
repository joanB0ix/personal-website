import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { normalizeBaseUrl } from "@/lib/format";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = normalizeBaseUrl(siteConfig.url);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
