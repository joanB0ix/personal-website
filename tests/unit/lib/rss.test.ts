import { describe, expect, it } from "vitest";
import { buildRssFeed } from "@/lib/rss";
import type { BlogPostMeta } from "@/lib/content/types";

describe("RSS feed builder", () => {
  it("builds valid RSS 2.0 XML with escaped items and normalized URLs", () => {
    const posts: BlogPostMeta[] = [
      {
        slug: "first-post",
        title: "A & B <Test>",
        date: "2026-11-18",
        summary: `Summary with "quotes" & 'apostrophes'`,
        tags: ["aws", "react"],
        draft: false,
        readingTimeMinutes: 3,
        wordCount: 500,
      },
    ];

    const xml = buildRssFeed(
      {
        siteName: "Joan Boix",
        siteUrl: "https://joanboix.dev/",
        description: "Engineering notes & projects",
      },
      posts
    );

    expect(xml).toContain(`<rss version="2.0"`);
    expect(xml).toContain(`<title>Joan Boix Writing</title>`);
    expect(xml).toContain(`<link>https://joanboix.dev/blog</link>`);
    expect(xml).toContain(`<title>A &amp; B &lt;Test&gt;</title>`);
    expect(xml).toContain(
      `<guid isPermaLink="true">https://joanboix.dev/blog/first-post</guid>`
    );
    expect(xml).toContain(`<category>aws</category><category>react</category>`);
  });

  it("produces a valid empty channel when there are no posts", () => {
    const xml = buildRssFeed(
      {
        siteName: "Joan Boix",
        siteUrl: "https://joanboix.dev",
        description: "Notes",
      },
      []
    );
    expect(xml).toContain("<channel>");
    expect(xml).not.toContain("<item>");
  });
});
