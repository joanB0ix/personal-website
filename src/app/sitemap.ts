import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getAllPosts, getCaseStudyProjects } from "@/lib/content";
import { buildAbsoluteUrl } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const caseStudies = getCaseStudyProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: buildAbsoluteUrl(siteConfig.url, "/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: buildAbsoluteUrl(siteConfig.url, "/projects"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: buildAbsoluteUrl(siteConfig.url, "/blog"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: buildAbsoluteUrl(siteConfig.url, `/blog/${post.slug}`),
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = caseStudies.map((project) => ({
    url: buildAbsoluteUrl(siteConfig.url, `/projects/${project.slug}`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...postRoutes, ...projectRoutes];
}
