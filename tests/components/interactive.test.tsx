import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ShareBar } from "@/components/share-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { CodeBlock } from "@/components/mdx/code-block";
import { Callout, MdxLink, Terminal } from "@/components/mdx/mdx-primitives";
import { TableOfContents } from "@/components/table-of-contents";

describe("interactive components", () => {
  beforeEach(() => {
    document.head.innerHTML = `<meta name="color-scheme" content="light dark" />`;
    window.localStorage.clear();
  });

  it("copies email and falls back to mailto when clipboard is unavailable", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<CopyEmailButton email="joan@example.com" />);
    await user.click(screen.getByRole("button", { name: "joan@example.com" }));
    expect(writeText).toHaveBeenCalledWith("joan@example.com");
    expect(screen.getByText("copied joan@example.com")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /open mail/i })).toHaveAttribute(
      "href",
      "mailto:joan@example.com"
    );
  });

  it("renders CopyEmailButton in compact variant for the spine utility bar", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<CopyEmailButton email="joan@example.com" variant="compact" />);
    await user.click(screen.getByRole("button", { name: "joan@example.com" }));
    expect(writeText).toHaveBeenCalledWith("joan@example.com");
    expect(screen.getByText("copied joan@example.com")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open mail client" })).toHaveAttribute(
      "href",
      "mailto:joan@example.com"
    );
  });

  it("renders ShareBar with encoded share links and copies current URL", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(
      <ShareBar
        title="My Post"
        url="https://joanboix.dev/blog/my-post"
        label="share this case study"
      />
    );
    expect(screen.getByText("share this case study")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /post on x/i })).toHaveAttribute(
      "href",
      expect.stringContaining("My%20Post")
    );
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      expect.stringContaining("joanboix.dev")
    );

    await user.click(screen.getByRole("button", { name: /copy link/i }));
    expect(screen.getByText("link copied")).toBeInTheDocument();
  });

  it("toggles color scheme and syncs across storage events in ThemeToggle", async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(screen.getByTitle("Toggle color theme"));
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");

    window.localStorage.setItem("color-scheme", "light");
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: "color-scheme" }));
    });
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("light");
  });

  it("copies code text in CodeBlock", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(
      <CodeBlock>
        <code>const x = 42;</code>
      </CodeBlock>
    );

    await user.click(screen.getByRole("button", { name: /copy code/i }));
    expect(writeText).toHaveBeenCalledWith("const x = 42;");
    expect(screen.getByText("copied")).toBeInTheDocument();
  });

  it("renders MDX helper components (Callout, Terminal, MdxLink)", () => {
    render(
      <div>
        <Callout type="tip" title="Pro tip">
          Keep it simple.
        </Callout>
        <Callout>Default note.</Callout>
        <Terminal title="bash" command="echo hi" output="hi">
          <span>extra</span>
        </Terminal>
        <MdxLink href="/blog">Internal</MdxLink>
        <MdxLink href="https://example.com">External</MdxLink>
      </div>
    );

    expect(screen.getByText("[Pro tip]")).toBeInTheDocument();
    expect(screen.getByText("[NOTE]")).toBeInTheDocument();
    expect(screen.getByText("echo hi")).toBeInTheDocument();
    expect(screen.getByText("hi")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Internal" })).toHaveAttribute(
      "href",
      "/blog"
    );
    expect(screen.getByRole("link", { name: "External" })).toHaveAttribute(
      "target",
      "_blank"
    );
  });

  it("renders TableOfContents when 2+ headings exist and tracks active intersection", () => {
    const { rerender } = render(
      <TableOfContents
        headings={[{ id: "only", text: "Only One", level: 2 }]}
      />
    );
    expect(screen.queryByLabelText("Table of contents")).not.toBeInTheDocument();

    let observerCallback: IntersectionObserverCallback | null = null;
    const observe = vi.fn();
    const disconnect = vi.fn();

    class MockIntersectionObserver {
      constructor(cb: IntersectionObserverCallback) {
        observerCallback = cb;
      }
      observe = observe;
      disconnect = disconnect;
      unobserve = vi.fn();
    }
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    rerender(
      <div>
        <h2 id="intro">Intro</h2>
        <h3 id="details">Details</h3>
        <TableOfContents
          headings={[
            { id: "intro", text: "Intro", level: 2 },
            { id: "details", text: "Details", level: 3 },
          ]}
        />
      </div>
    );

    expect(screen.getByLabelText("Table of contents")).toBeInTheDocument();
    expect(observe).toHaveBeenCalledTimes(2);

    const introTarget = document.getElementById("intro")!;
    const detailsTarget = document.getElementById("details")!;
    act(() => {
      observerCallback?.(
        [
          { isIntersecting: true, target: detailsTarget } as unknown as IntersectionObserverEntry,
          { isIntersecting: true, target: introTarget } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });
    expect(screen.getByRole("link", { name: "Intro" }).className).toContain(
      "text-accent"
    );

    act(() => {
      observerCallback?.(
        [{ isIntersecting: false, target: introTarget } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
    expect(screen.getByRole("link", { name: "Details" }).className).toContain(
      "text-accent"
    );
  });
});
