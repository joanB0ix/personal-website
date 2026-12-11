import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CommandPalette } from "@/components/command-palette";
import { requestOpenCommandPalette } from "@/lib/palette-events";

const mockPush = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

describe("CommandPalette", () => {
  beforeEach(() => {
    mockPush.mockReset();
    document.head.innerHTML = `<meta name="color-scheme" content="light dark" />`;
    window.localStorage.clear();
  });

  const renderPalette = () =>
    render(
      <CommandPalette
        email="joanboixavalos@gmail.com"
        posts={[{ slug: "aws-notes", title: "AWS Notes", date: "Nov 18, 2026" }]}
        projects={[
          {
            slug: "scribe-rs",
            title: "Scribe RS",
            year: "2026",
            href: "/projects/scribe-rs",
            external: false,
          },
          {
            slug: "cli",
            title: "External CLI",
            year: "2025",
            href: "https://github.com/joanB0ix",
            external: true,
          },
        ]}
      />
    );

  it("opens on Cmd+K / custom event, filters items, and navigates with keyboard", async () => {
    const user = userEvent.setup();
    const { container } = renderPalette();
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(false);

    // Open via Cmd+K
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(dialog.open).toBe(true);

    // Toggle closed via Cmd+K
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(dialog.open).toBe(false);

    // Open via typed palette event
    act(() => {
      requestOpenCommandPalette();
    });
    expect(dialog.open).toBe(true);

    // Filter and select via ArrowDown/ArrowUp/Enter
    const input = screen.getByLabelText("Search commands");
    await user.type(input, "AWS Notes");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    fireEvent.keyDown(input, { key: "Enter" });

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/blog/aws-notes");
      expect(dialog.open).toBe(false);
    });
  });

  it("executes theme, copy, external link, and no-match states cleanly", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    const { container } = renderPalette();
    const dialog = container.querySelector("dialog")!;

    const reopen = () => {
      act(() => {
        requestOpenCommandPalette();
      });
    };

    reopen();

    // Toggle theme action
    await user.click(screen.getByRole("button", { name: /Toggle light \/ dark theme/i }));
    expect(screen.getByRole("status")).toHaveTextContent("Switched to dark mode");

    // System theme action
    reopen();
    await user.click(screen.getByRole("button", { name: /Use system theme/i }));
    expect(screen.getByRole("status")).toHaveTextContent("Following system color scheme");

    // Copy email action
    reopen();
    await user.click(screen.getByRole("button", { name: /Copy email address/i }));
    expect(writeText).toHaveBeenCalledWith("joanboixavalos@gmail.com");

    // Copy URL action
    reopen();
    await user.click(screen.getByRole("button", { name: /Copy current page URL/i }));
    expect(await screen.findByRole("status")).toHaveTextContent("Copied page URL");

    // External project link
    reopen();
    await user.click(screen.getByRole("button", { name: /External CLI/i }));
    expect(openSpy).toHaveBeenCalledWith(
      "https://github.com/joanB0ix",
      "_blank",
      "noopener,noreferrer"
    );

    // Re-open, check empty query message, then close button
    reopen();
    await user.type(screen.getByLabelText("Search commands"), "zzzzz-no-match");
    expect(screen.getByText(/No matching commands/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close command palette" }));
    expect(dialog.open).toBe(false);
  });
});
