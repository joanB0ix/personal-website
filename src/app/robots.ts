import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { buildAbsoluteUrl } from "@/lib/format";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: buildAbsoluteUrl(siteConfig.url, "/sitemap.xml"),
  };
}
