import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { BlogList } from "@/components/blog-list";

const SAMPLE_POSTS = [
  {
    slug: "multi-region-aws",
    title: "Multi-Region AWS Notes",
    date: "2026-11-18",
    formattedDate: "Nov 18, 2026",
    summary: "Lessons on regional failover.",
    tags: ["aws", "systems"],
    draft: false,
    readingTimeMinutes: 4,
    wordCount: 800,
  },
  {
    slug: "react-forms",
    title: "Accessible React Forms",
    date: "2026-10-01",
    formattedDate: "Oct 01, 2026",
    summary: "Keeping web forms fast and plain.",
    tags: ["react"],
    draft: false,
    readingTimeMinutes: 3,
    wordCount: 600,
  },
];

describe("BlogList", () => {
  it("renders empty state when there are no posts", () => {
    render(<BlogList posts={[]} tags={[]} />);
    expect(screen.getByText("// no posts published yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "RSS feed" })).toHaveAttribute(
      "href",
      "/rss.xml"
    );
  });

  it("filters by search query, tag pills, clear search, and resets empty matches", async () => {
    const user = userEvent.setup();
    render(<BlogList posts={SAMPLE_POSTS} tags={["aws", "react", "systems"]} />);

    expect(screen.getByText("Multi-Region AWS Notes")).toBeInTheDocument();
    expect(screen.getByText("Accessible React Forms")).toBeInTheDocument();

    // Filter by tag then click "all" pill to reset tag
    await user.click(screen.getByRole("button", { name: "#aws" }));
    expect(screen.getByText("Multi-Region AWS Notes")).toBeInTheDocument();
    expect(screen.queryByText("Accessible React Forms")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^all/i }));
    expect(screen.getByText("Accessible React Forms")).toBeInTheDocument();

    // Toggle tag on and off by clicking it twice
    await user.click(screen.getByRole("button", { name: "#aws" }));
    await user.click(screen.getByRole("button", { name: "#aws" }));
    expect(screen.getByText("Accessible React Forms")).toBeInTheDocument();

    // Search filter + clear button
    const input = screen.getByLabelText("Filter blog posts");
    await user.type(input, "failover");
    expect(screen.getByText("Multi-Region AWS Notes")).toBeInTheDocument();
    expect(screen.queryByText("Accessible React Forms")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(screen.getByText("Accessible React Forms")).toBeInTheDocument();

    // Empty search match + reset filters
    await user.type(input, "nonexistent-topic");
    expect(screen.getByText("No articles match your filter.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "reset filters" }));
    expect(screen.getByText("Multi-Region AWS Notes")).toBeInTheDocument();
  });
});
