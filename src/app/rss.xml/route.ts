import { siteConfig } from "@/data/site";
import { getAllPosts } from "@/lib/content";
import { buildRssFeed } from "@/lib/rss";

export function GET() {
  const xml = buildRssFeed(
    {
      siteName: siteConfig.name,
      siteUrl: siteConfig.url,
      description:
        "Essays, personal reflections, and software engineering notes by Joan Boix.",
    },
    getAllPosts()
  );

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
