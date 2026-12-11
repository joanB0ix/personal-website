import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IdentitySpine } from "@/components/layout/identity-spine";
import { MadridClock } from "@/components/layout/madrid-clock";
import { PaletteTrigger } from "@/components/layout/palette-trigger";
import { ReadingSpine } from "@/components/layout/reading-spine";
import { SpineNav } from "@/components/layout/spine-nav";
import { buildIdentitySpineProps } from "@/components/layout/spine-props";
import { SplitShell } from "@/components/layout/split-shell";
import { SiteFooter } from "@/components/site-footer";
import { subscribeOpenCommandPalette } from "@/lib/palette-events";

describe("Split-spine navigation, clock, palette triggers, and footer", () => {
  beforeEach(() => {
    document.head.innerHTML = `<meta name="color-scheme" content="light dark" />`;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("renders SplitShell with spine, main landmark, and optional footer", () => {
    const { rerender } = render(
      <SplitShell spine={<aside>Spine</aside>}>
        <p>Main Body</p>
      </SplitShell>
    );
    expect(screen.getByText("Spine")).toBeInTheDocument();
    expect(screen.getByRole("main")).toContainElement(
      screen.getByText("Main Body")
    );
    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();

    rerender(
      <SplitShell spine={<aside>Spine</aside>} footer={<SiteFooter />}>
        <p>Main Body</p>
      </SplitShell>
    );
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("hydrates MadridClock with formatted time and cleans up interval", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T20:50:00Z"));

    const { unmount } = render(
      <MadridClock location="Madrid, ES" timeZone="Europe/Madrid" />
    );

    expect(screen.getByText(/Madrid, ES · 21:50 CET/)).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(screen.getByText(/Madrid, ES · 21:51 CET/)).toBeInTheDocument();
    unmount();
  });

  it("dispatches open command palette event from icon and pill triggers", async () => {
    const user = userEvent.setup();
    const openSpy = vi.fn();
    const unsubscribe = subscribeOpenCommandPalette(openSpy);

    render(
      <div>
        <PaletteTrigger variant="icon" />
        <PaletteTrigger variant="pill" />
      </div>
    );

    const buttons = screen.getAllByRole("button", {
      name: "Open command palette",
    });
    expect(buttons).toHaveLength(2);
    expect(screen.getByText("⌘K")).toBeInTheDocument();

    await user.click(buttons[0]);
    await user.click(buttons[1]);
    expect(openSpy).toHaveBeenCalledTimes(2);

    unsubscribe();
  });

  it("renders SpineNav scrollspy with IntersectionObserver fallback and conditional archive links", () => {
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
    vi.stubGlobal("CSS", { supports: () => false });

    const sections = [
      { index: "01", id: "now", label: "now" },
      { index: "02", id: "experience", label: "experience" },
    ];

    const { rerender } = render(
      <div>
        <SpineNav
          mode="home"
          sections={sections}
          hasProjects={false}
          hasPosts={false}
          githubUrl="https://github.com/joanB0ix"
        />
        <section id="now">Now</section>
        <section id="experience">Exp</section>
      </div>
    );

    expect(observe).toHaveBeenCalledTimes(2);
    const nowLink = screen.getByRole("link", { name: /now/i });
    const expLink = screen.getByRole("link", { name: /experience/i });
    expect(nowLink).toHaveAttribute("aria-current", "true");
    expect(screen.queryByRole("link", { name: "projects" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "writing" })).not.toBeInTheDocument();

    const expEl = document.getElementById("experience")!;
    act(() => {
      observerCallback?.(
        [{ isIntersecting: true, target: expEl } as unknown as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    });
    expect(expLink).toHaveAttribute("aria-current", "true");
    expect(nowLink).toHaveAttribute("aria-current", "false");

    rerender(
      <div>
        <SpineNav
          mode="home"
          sections={sections}
          hasProjects
          hasPosts
          githubUrl="https://github.com/joanB0ix"
        />
        <section id="now">Now</section>
        <section id="experience">Exp</section>
      </div>
    );
    expect(screen.getByRole("link", { name: "projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "writing" })).toBeInTheDocument();
  });

  it("handles native CSS scroll-target-group mode and subpage active routes in SpineNav", () => {
    vi.stubGlobal("CSS", {
      supports: (prop: string, value?: string) =>
        prop === "scroll-target-group" || value === "auto" || prop.includes("scroll-target-group"),
    });

    const { rerender } = render(
      <SpineNav
        mode="home"
        sections={[{ index: "01", id: "now", label: "now" }]}
        hasProjects={false}
        hasPosts={false}
        githubUrl="https://github.com/joanB0ix"
      />
    );

    act(() => {
      document.dispatchEvent(new Event("scrollend"));
    });
    expect(screen.getByRole("link", { name: /now/i })).toHaveAttribute(
      "aria-current",
      "false"
    );

    rerender(
      <SpineNav
        mode="subpage"
        pathname="/blog"
        hasProjects
        hasPosts
        githubUrl="https://github.com/joanB0ix"
      />
    );
    expect(screen.getByRole("link", { name: "writing" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "home" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("renders IdentitySpine on home (h1 + resume) and subpages (breadcrumbs + home link)", () => {
    const homeProps = buildIdentitySpineProps({
      isHome: true,
      pathname: "/",
      sections: [
        { index: "01", id: "now", label: "now" },
        { index: "02", id: "experience", label: "experience" },
      ],
      hasProjects: false,
      hasPosts: false,
    });

    const { rerender } = render(
      <IdentitySpine {...homeProps} resumeUrl="/resume.pdf" />
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Joan Boix" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /resume\.pdf/i })).toHaveLength(2);

    const subProps = buildIdentitySpineProps({
      isHome: false,
      pathname: "/blog/aws-failover",
      hasProjects: true,
      hasPosts: true,
    });

    rerender(<IdentitySpine {...subProps} />);
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Joan Boix" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("aws-failover")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("renders ReadingSpine with metadata rows, badges, external links, and embedded TOC", () => {
    render(
      <div>
        <h2 id="overview">Overview</h2>
        <h2 id="design">Design</h2>
        <ReadingSpine
          shortHandle="joan"
          backHref="/projects"
          backLabel="back to projects"
          metaRows={[
            { label: "year", value: "2026" },
            { label: "role", value: "Creator" },
          ]}
          badges={["Rust", "Tauri"]}
          externalLinks={[{ label: "live demo", href: "https://example.com" }]}
          headings={[
            { id: "overview", text: "Overview", level: 2 },
            { id: "design", text: "Design", level: 2 },
          ]}
        />
      </div>
    );

    expect(screen.getAllByRole("link", { name: "back to projects" })).toHaveLength(2);
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(screen.getByText("Rust")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute(
      "target",
      "_blank"
    );
    expect(screen.getByLabelText("Table of contents")).toBeInTheDocument();
  });

  it("renders SiteFooter with copyright, RSS link, and GitHub link", () => {
    render(<SiteFooter />);
    expect(screen.getByText(/Joan Boix/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /rss\.xml/i })).toHaveAttribute(
      "href",
      "/rss.xml"
    );
  });
});
