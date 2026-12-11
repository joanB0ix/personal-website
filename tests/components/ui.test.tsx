import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BackLink } from "@/components/ui/back-link";
import { EmptyState } from "@/components/ui/empty-state";
import { ExternalLink } from "@/components/ui/external-link";
import { PageHeader } from "@/components/ui/page-header";
import { TagBadge } from "@/components/ui/tag-badge";
import { SectionHeader } from "@/components/section-header";

describe("shared UI primitives", () => {
  it("renders EmptyState with terminal comment label and body", () => {
    render(<EmptyState label="in progress">Coming soon.</EmptyState>);
    expect(screen.getByText("// in progress")).toBeInTheDocument();
    expect(screen.getByText("Coming soon.")).toBeInTheDocument();
  });

  it("renders TagBadge in bordered and plain variants", () => {
    const { rerender } = render(<TagBadge>Rust</TagBadge>);
    expect(screen.getByText("Rust").className).toContain("border");

    rerender(<TagBadge variant="plain">Go</TagBadge>);
    expect(screen.getByText("Go").className).not.toContain("border");
  });

  it("renders ExternalLink with safe target and rel attributes", () => {
    render(<ExternalLink href="https://github.com/joanB0ix">GitHub</ExternalLink>);
    const link = screen.getByRole("link", { name: "GitHub" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders PageHeader with and without optional action", () => {
    const { rerender } = render(
      <PageHeader kicker="~/blog" title="Writing" description="Notes" />
    );
    expect(screen.getByRole("heading", { level: 1, name: "Writing" })).toBeInTheDocument();
    expect(screen.getByText("~/blog")).toBeInTheDocument();

    rerender(
      <PageHeader
        kicker="~/blog"
        title="Writing"
        description="Notes"
        action={<a href="/rss.xml">RSS</a>}
      />
    );
    expect(screen.getByRole("link", { name: "RSS" })).toBeInTheDocument();
  });

  it("renders SectionHeader with optional action link or meta", () => {
    const { rerender } = render(<SectionHeader index="01" label="experience" />);
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("experience")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();

    rerender(
      <SectionHeader index="01" label="now" meta="madrid · active" />
    );
    expect(screen.getByText("madrid · active")).toBeInTheDocument();

    rerender(
      <SectionHeader
        index="02"
        label="projects"
        actionHref="/projects"
        actionLabel="all projects"
      />
    );
    expect(screen.getByRole("link", { name: /all projects/i })).toHaveAttribute(
      "href",
      "/projects"
    );
  });

  it("renders BackLink in subtle and button variants", () => {
    const { rerender } = render(<BackLink href="/blog" label="back to writing" />);
    const subtle = screen.getByRole("link", { name: "back to writing" });
    expect(subtle).toHaveAttribute("href", "/blog");
    expect(subtle.className).not.toContain("border-border-strong");

    rerender(<BackLink href="/" label="cd ~/joan" variant="button" />);
    const btn = screen.getByRole("link", { name: "cd ~/joan" });
    expect(btn).toHaveAttribute("href", "/");
    expect(btn.className).toContain("border-border-strong");
  });
});
