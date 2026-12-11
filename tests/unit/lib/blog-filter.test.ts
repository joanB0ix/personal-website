import { describe, expect, it } from "vitest";
import { filterIndexedBlogPosts, indexBlogPosts } from "@/lib/blog-filter";

describe("blog-filter utilities", () => {
  const posts = [
    {
      slug: "multi-region",
      title: "Multi-Region AWS",
      summary: "Failover architecture",
      tags: ["aws", "systems"],
    },
    {
      slug: "react-forms",
      title: "React Forms",
      summary: "Fast accessible inputs",
      tags: ["react"],
    },
  ];

  const indexed = indexBlogPosts(posts);

  it("returns all posts when query and tag are empty", () => {
    expect(filterIndexedBlogPosts(indexed, "", null)).toEqual(posts);
    expect(filterIndexedBlogPosts(indexed, "   ", null)).toEqual(posts);
  });

  it("filters by tag, query, or both combined", () => {
    expect(filterIndexedBlogPosts(indexed, "", "aws")).toEqual([posts[0]]);
    expect(filterIndexedBlogPosts(indexed, "accessible", null)).toEqual([
      posts[1],
    ]);
    expect(filterIndexedBlogPosts(indexed, "failover", "react")).toEqual([]);
  });
});
