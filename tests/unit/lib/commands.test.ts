import { describe, expect, it, vi } from "vitest";
import {
  buildPaletteItems,
  executePaletteItem,
  filterPaletteItems,
  groupPaletteItems,
  type PaletteExecutionContext,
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
    expect(items.some((i) => i.id === "nav-now")).toBe(true);
    expect(items.some((i) => i.id === "nav-experience")).toBe(true);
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

  it("executes all action types and navigation items cleanly", async () => {
    const createCtx = (
      overrides?: Partial<PaletteExecutionContext>
    ): PaletteExecutionContext => ({
      email: "joan@example.com",
      getCurrentUrl: () => "https://joanboix.dev/blog",
      copyText: vi.fn().mockResolvedValue(true),
      toggleTheme: vi.fn().mockReturnValue("dark"),
      setSystemTheme: vi.fn(),
      navigateInternal: vi.fn(),
      openExternal: vi.fn(),
      ...overrides,
    });

    const toggleItem = items.find((i) => i.id === "action-toggle-theme")!;
    expect(await executePaletteItem(toggleItem, createCtx())).toEqual({
      feedback: "Switched to dark mode",
      close: "delayed",
      delayMs: 320,
    });

    const sysItem = items.find((i) => i.id === "action-system-theme")!;
    const sysCtx = createCtx();
    expect(await executePaletteItem(sysItem, sysCtx)).toEqual({
      feedback: "Following system color scheme",
      close: "delayed",
      delayMs: 320,
    });
    expect(sysCtx.setSystemTheme).toHaveBeenCalledTimes(1);

    const emailItem = items.find((i) => i.id === "action-copy-email")!;
    expect(await executePaletteItem(emailItem, createCtx())).toEqual({
      feedback: "Copied joan@example.com",
      close: "delayed",
      delayMs: 480,
    });
    expect(
      await executePaletteItem(
        emailItem,
        createCtx({ copyText: vi.fn().mockResolvedValue(false) })
      )
    ).toEqual({
      feedback: "joan@example.com",
      close: "none",
    });

    const urlItem = items.find((i) => i.id === "action-copy-url")!;
    expect(await executePaletteItem(urlItem, createCtx())).toEqual({
      feedback: "Copied page URL",
      close: "delayed",
      delayMs: 480,
    });
    expect(
      await executePaletteItem(
        urlItem,
        createCtx({ copyText: vi.fn().mockResolvedValue(false) })
      )
    ).toEqual({
      feedback: "Unable to access clipboard",
      close: "none",
    });

    const postItem = items.find((i) => i.id === "post-rust-cli")!;
    const navCtx = createCtx();
    expect(await executePaletteItem(postItem, navCtx)).toEqual({
      close: "immediate",
    });
    expect(navCtx.navigateInternal).toHaveBeenCalledWith("/blog/rust-cli");

    const rssItem = items.find((i) => i.id === "action-rss")!;
    const extCtx = createCtx();
    expect(await executePaletteItem(rssItem, extCtx)).toEqual({
      close: "immediate",
    });
    expect(extCtx.openExternal).toHaveBeenCalledWith("/rss.xml");

    const noopItem = {
      id: "noop",
      label: "Noop",
      group: "Actions" as const,
      icon: "arrow" as const,
      searchText: "noop",
    };
    expect(await executePaletteItem(noopItem, createCtx())).toEqual({
      close: "none",
    });
  });
});
