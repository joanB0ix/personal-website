import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { subscribeOpenCommandPalette } from "@/lib/palette-events";

const mockPathname = vi.fn(() => "/blog/my-post");

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

describe("SiteHeader & SiteFooter", () => {
  it("renders dynamic breadcrumbs, active nav link, and dispatches palette event", async () => {
    const user = userEvent.setup();
    const openSpy = vi.fn();
    const unsubscribe = subscribeOpenCommandPalette(openSpy);

    render(<SiteHeader shortHandle="joan" />);
    expect(screen.getByRole("link", { name: "~/joan" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("my-post")).toHaveAttribute("aria-current", "page");

    const blogNavLink = screen
      .getAllByRole("link", { name: "blog" })
      .find((el) => el.className.includes("text-accent"));
    expect(blogNavLink).toBeDefined();

    await user.click(screen.getByRole("button", { name: "Open command palette" }));
    expect(openSpy).toHaveBeenCalledTimes(1);

    unsubscribe();
  });

  it("renders SiteFooter with copyright and RSS link", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/Joan Boix/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /rss\.xml/i })).toHaveAttribute(
      "href",
      "/rss.xml"
    );
  });
});
