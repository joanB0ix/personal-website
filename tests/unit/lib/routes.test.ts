import { describe, expect, it } from "vitest";
import {
  PLACEHOLDER_SLUG,
  buildStaticSlugParams,
  getBreadcrumbSegments,
  isNavLinkActive,
  isPlaceholderSlug,
} from "@/lib/routes";

describe("route utilities", () => {
  it("detects placeholder slugs", () => {
    expect(isPlaceholderSlug(PLACEHOLDER_SLUG)).toBe(true);
    expect(isPlaceholderSlug("my-post")).toBe(false);
  });

  it("builds static slug params with placeholder fallback when empty", () => {
    expect(buildStaticSlugParams([])).toEqual([{ slug: PLACEHOLDER_SLUG }]);
    expect(buildStaticSlugParams(["a", "b"])).toEqual([
      { slug: "a" },
      { slug: "b" },
    ]);
  });

  it("builds breadcrumb segments for root and nested paths", () => {
    expect(getBreadcrumbSegments("/")).toEqual([]);
    expect(getBreadcrumbSegments("/blog/my-post")).toEqual([
      { label: "blog", href: "/blog" },
      { label: "my-post", href: "/blog/my-post" },
    ]);
  });

  it("evaluates active nav links accurately", () => {
    expect(isNavLinkActive("/blog", "/blog")).toBe(true);
    expect(isNavLinkActive("/blog/first-post", "/blog")).toBe(true);
    expect(isNavLinkActive("/projects", "/blog")).toBe(false);
    expect(isNavLinkActive("/", "/#contact")).toBe(false);
  });
});
