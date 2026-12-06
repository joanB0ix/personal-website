import { escapeXml, normalizeBaseUrl } from "@/lib/format";
import type { BlogPostMeta } from "@/lib/content/types";

export interface RssFeedConfig {
  siteName: string;
  siteUrl: string;
  description: string;
}

export function buildRssFeed(
  config: RssFeedConfig,
  posts: readonly BlogPostMeta[]
): string {
  const baseUrl = normalizeBaseUrl(config.siteUrl);

  const itemsXml = posts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}`;
      const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
      const categories = post.tags
        .map((tag) => `<category>${escapeXml(tag)}</category>`)
        .join("");

      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${link}</link>`,
        `<guid isPermaLink="true">${link}</guid>`,
        `<pubDate>${pubDate}</pubDate>`,
        `<description>${escapeXml(post.summary)}</description>`,
        categories,
        "</item>",
      ].join("");
    })
    .join("");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">`,
    `<channel>`,
    `<title>${escapeXml(config.siteName)} Writing</title>`,
    `<link>${baseUrl}/blog</link>`,
    `<description>${escapeXml(config.description)}</description>`,
    `<language>en-us</language>`,
    `<atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    `</channel>`,
    `</rss>`,
  ].join("");
}
