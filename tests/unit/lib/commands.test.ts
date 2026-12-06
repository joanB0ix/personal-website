import { describe, expect, it } from "vitest";
import {
  buildPaletteItems,
  filterPaletteItems,
  groupPaletteItems,
} from "@/lib/commands";

describe("command palette pure logic", () => {
  const items = buildPaletteItems({
    email: "joan@example.com",
    posts: [{ slug: "rust-cli", title: "Building a Rust CLI", date: "Nov 18, 2026" }],
    projects: [
      {
        slug: "scribe",
        title: "Scribe Clone",
        year: "2026",
        href: "/projects/scribe",
        external: false,
      },
    ],
  });

  it("includes pages, posts, projects, and actions", () => {
    expect(items.some((i) => i.id === "nav-home")).toBe(true);
    expect(items.some((i) => i.id === "post-rust-cli")).toBe(true);
    expect(items.some((i) => i.id === "project-scribe")).toBe(true);
    expect(items.some((i) => i.id === "action-copy-email" && i.subtitle === "joan@example.com")).toBe(true);
  });

  it("filters case-insensitively across label, subtitle, group, and keywords", () => {
    expect(filterPaletteItems(items, "")).toHaveLength(items.length);
    expect(filterPaletteItems(items, "   ")).toHaveLength(items.length);

    const rustMatches = filterPaletteItems(items, "RUST");
    expect(rustMatches.map((i) => i.id)).toEqual(["post-rust-cli"]);

    const rssMatches = filterPaletteItems(items, "subscribe");
    expect(rssMatches.map((i) => i.id)).toEqual(["action-rss"]);

    expect(filterPaletteItems(items, "no-such-match-xyz")).toEqual([]);
  });

  it("groups items while preserving contiguous flat indices", () => {
    const groups = groupPaletteItems(items);
    expect(groups.map((g) => g.name)).toEqual([
      "Pages",
      "Writing",
      "Projects",
      "Actions",
    ]);

    const flatIndices = groups.flatMap((g) => g.entries.map((e) => e.flatIndex));
    expect(flatIndices).toEqual(items.map((_, idx) => idx));
  });
});
