import { describe, expect, it } from "vitest";
import {
  buildAbsoluteUrl,
  cn,
  escapeXml,
  extractHostname,
  formatDisplayDate,
  formatTimeInZone,
  normalizeBaseUrl,
  resolveSiteUrl,
} from "@/lib/format";

describe("format utilities", () => {
  describe("cn", () => {
    it("joins truthy class names and omits falsy values", () => {
      expect(cn("a", false, null, undefined, "b", "c")).toBe("a b c");
      expect(cn(false, undefined)).toBe("");
    });
  });

  describe("formatDisplayDate", () => {
    it("formats ISO dates in UTC short month format", () => {
      expect(formatDisplayDate("2026-11-18")).toBe("Nov 18, 2026");
      expect(formatDisplayDate("2026-01-05")).toBe("Jan 05, 2026");
    });

    it("returns the original string for invalid dates", () => {
      expect(formatDisplayDate("not-a-date")).toBe("not-a-date");
    });
  });

  describe("formatTimeInZone", () => {
    it("formats winter CET and summer CEST Madrid times in 24-hour format", () => {
      expect(formatTimeInZone(new Date("2026-12-11T20:50:00Z"), "Europe/Madrid")).toBe(
        "21:50 CET"
      );
      expect(formatTimeInZone(new Date("2026-07-11T20:50:00Z"), "Europe/Madrid")).toBe(
        "22:50 CEST"
      );
    });
  });

  describe("escapeXml", () => {
    it("escapes all five XML special characters", () => {
      expect(escapeXml(`A & B < "C" > 'D'`)).toBe(
        "A &amp; B &lt; &quot;C&quot; &gt; &apos;D&apos;"
      );
    });
  });

  describe("normalizeBaseUrl", () => {
    it("strips one or more trailing slashes", () => {
      expect(normalizeBaseUrl("https://joanboix.dev/")).toBe(
        "https://joanboix.dev"
      );
      expect(normalizeBaseUrl("https://joanboix.dev///")).toBe(
        "https://joanboix.dev"
      );
      expect(normalizeBaseUrl("https://joanboix.dev")).toBe(
        "https://joanboix.dev"
      );
    });
  });

  describe("buildAbsoluteUrl", () => {
    it("joins base URL and pathname consistently", () => {
      expect(buildAbsoluteUrl("https://joanboix.dev/", "/")).toBe(
        "https://joanboix.dev/"
      );
      expect(buildAbsoluteUrl("https://joanboix.dev/", "/blog/hello")).toBe(
        "https://joanboix.dev/blog/hello"
      );
      expect(buildAbsoluteUrl("https://joanboix.dev", "rss.xml")).toBe(
        "https://joanboix.dev/rss.xml"
      );
    });
  });

  describe("resolveSiteUrl", () => {
    it("prefers NEXT_PUBLIC_SITE_URL, then VERCEL_PROJECT_PRODUCTION_URL, then fallback", () => {
      expect(
        resolveSiteUrl({
          NEXT_PUBLIC_SITE_URL: "https://custom.example.com/",
          VERCEL_PROJECT_PRODUCTION_URL: "preview.vercel.app",
        })
      ).toBe("https://custom.example.com");

      expect(
        resolveSiteUrl({
          VERCEL_PROJECT_PRODUCTION_URL: "personal.vercel.app/",
        })
      ).toBe("https://personal.vercel.app");

      expect(resolveSiteUrl({})).toBe("https://joanboix.dev");
    });
  });

  describe("extractHostname", () => {
    it("returns host for valid URLs and falls back on invalid URLs", () => {
      expect(extractHostname("https://joanboix.dev/blog")).toBe("joanboix.dev");
      expect(extractHostname("not-a-valid-url")).toBe("joanboix.dev");
    });
  });
});
