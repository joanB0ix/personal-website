import { describe, expect, it } from "vitest";
import {
  cn,
  escapeXml,
  formatDisplayDate,
  normalizeBaseUrl,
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
});
