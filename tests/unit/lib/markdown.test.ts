import { describe, expect, it } from "vitest";
import { computeReadingStats, extractHeadings } from "@/lib/markdown";

describe("markdown utilities", () => {
  describe("computeReadingStats", () => {
    it("strips fenced code blocks and HTML tags when counting words", () => {
      const md = [
        "Hello world from **markdown**.",
        "```ts",
        "const ignoredCode = 'one two three four five';",
        "```",
        "<Callout>More words here</Callout>",
      ].join("\n");

      const stats = computeReadingStats(md);
      expect(stats.wordCount).toBe(7);
      expect(stats.readingTimeMinutes).toBe(1);
    });

    it("handles empty markdown with minimum 1 minute reading time", () => {
      expect(computeReadingStats("   ")).toEqual({
        wordCount: 0,
        readingTimeMinutes: 1,
      });
    });

    it("scales reading time above 220 words per minute", () => {
      const longText = Array.from({ length: 450 }, () => "word").join(" ");
      const stats = computeReadingStats(longText);
      expect(stats.wordCount).toBe(450);
      expect(stats.readingTimeMinutes).toBe(3);
    });
  });

  describe("extractHeadings", () => {
    it("extracts h2 and h3 headings, strips inline formatting, and ignores code fences", () => {
      const md = [
        "# Ignored H1",
        "## First `Section`",
        "### Nested [Link](https://example.com) *Text*",
        "```md",
        "## Heading Inside Code Fence",
        "```",
        "## First `Section`",
        "##    ",
      ].join("\n");

      expect(extractHeadings(md)).toEqual([
        { id: "first-section", text: "First Section", level: 2 },
        { id: "nested-link-text", text: "Nested Link Text", level: 3 },
        { id: "first-section-1", text: "First Section", level: 2 },
      ]);
    });
  });
});
