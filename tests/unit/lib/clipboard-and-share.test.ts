import { describe, expect, it, vi } from "vitest";
import { copyTextToClipboard } from "@/lib/clipboard";
import { buildShareUrls } from "@/lib/share";

describe("clipboard utility", () => {
  it("returns true when clipboard writeText succeeds", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    await expect(copyTextToClipboard("hello")).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
  });

  it("returns false when clipboard writeText rejects", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    await expect(copyTextToClipboard("hello")).resolves.toBe(false);
  });

  it("returns false when clipboard API is unavailable", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });

    await expect(copyTextToClipboard("hello")).resolves.toBe(false);
  });
});

describe("share URL builder", () => {
  it("encodes title and URL for X and LinkedIn", () => {
    const urls = buildShareUrls(
      "Hello & World",
      "https://joanboix.dev/blog/hello"
    );
    expect(urls.xHref).toBe(
      "https://x.com/intent/tweet?text=Hello%20%26%20World&url=https%3A%2F%2Fjoanboix.dev%2Fblog%2Fhello"
    );
    expect(urls.linkedInHref).toBe(
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fjoanboix.dev%2Fblog%2Fhello"
    );
  });
});
