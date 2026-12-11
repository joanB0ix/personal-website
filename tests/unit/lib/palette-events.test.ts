import { describe, expect, it, vi } from "vitest";
import {
  requestOpenCommandPalette,
  subscribeOpenCommandPalette,
} from "@/lib/palette-events";

describe("palette-events", () => {
  it("subscribes, receives request events, and unsubscribes cleanly", () => {
    const handler = vi.fn();
    const unsubscribe = subscribeOpenCommandPalette(handler);

    requestOpenCommandPalette();
    expect(handler).toHaveBeenCalledTimes(1);

    unsubscribe();
    requestOpenCommandPalette();
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
