import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/site";
import { EarlierRolesDisclosure } from "@/components/sections/earlier-roles-disclosure";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { NowSection } from "@/components/sections/now-section";
import { ProjectListItem } from "@/components/sections/project-list-item";
import { RecentWriting } from "@/components/sections/recent-writing";
import { SelectedProjects } from "@/components/sections/selected-projects";
import type { BlogPostMeta, ProjectMeta } from "@/lib/content";

const SAMPLE_PROJECTS: ProjectMeta[] = [
  {
    slug: "scribe",
    title: "Scribe RS",
    year: "2026",
    summary: "Rust desktop workflow capture.",
    role: "Creator",
    stack: ["Rust", "Tauri"],
    github: "https://github.com/joanB0ix/scribe",
    live: "https://scribe.example.com",
    featured: true,
    hasCaseStudy: true,
    order: 1,
  },
  {
    slug: "demo-only",
    title: "Demo Only",
    year: "2025",
    summary: "External link project.",
    role: "Creator",
    stack: ["TypeScript"],
    live: "https://demo.example.com",
    featured: true,
    hasCaseStudy: false,
    order: 2,
  },
  {
    slug: "plain",
    title: "Plain Project",
    year: "2024",
    summary: "No links yet.",
    role: "Creator",
    stack: ["Go"],
    featured: false,
    hasCaseStudy: false,
    order: 3,
  },
];

const SAMPLE_POSTS: BlogPostMeta[] = [
  {
    slug: "first-post",
    title: "First Engineering Post",
    date: "2026-11-18",
    summary: "Notes from production.",
    tags: ["aws", "systems"],
    draft: false,
    readingTimeMinutes: 5,
    wordCount: 1000,
  },
];

describe("home and portfolio sections", () => {
  it("renders NowSection with status rows and inline links", () => {
    render(<NowSection index="01" items={siteConfig.now} />);

    expect(screen.getByText("now")).toBeInTheDocument();
    expect(screen.getByText("work")).toBeInTheDocument();
    expect(screen.getByText("building")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "target",
      "_blank"
    );
    expect(screen.getByRole("link", { name: /rss\.xml/i })).toHaveAttribute(
      "href",
      "/rss.xml"
    );
  });

  it("renders ExperienceTimeline featured roles, deduplicated stack, and optional resume link", () => {
    const { rerender } = render(
      <ExperienceTimeline items={siteConfig.experience} />
    );

    expect(screen.getByText("Software Development Engineer II")).toBeInTheDocument();
    expect(screen.getByText("Software Development Engineer I")).toBeInTheDocument();
    expect(screen.getByText("unauth browsing")).toBeInTheDocument();
    expect(screen.getByText("HP")).toBeInTheDocument();
    expect(screen.getByText("Cleverpy")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /resume\.pdf/i })).not.toBeInTheDocument();

    rerender(
      <ExperienceTimeline items={siteConfig.experience} resumeUrl="/resume.pdf" />
    );
    expect(screen.getByRole("link", { name: /resume\.pdf/i })).toHaveAttribute(
      "href",
      "/resume.pdf"
    );
  });

  it("toggles EarlierRolesDisclosure items individually and with expand/collapse all", async () => {
    const user = userEvent.setup();
    const earlier = siteConfig.experience.filter((item) => item.featured === false);

    const { container, rerender } = render(
      <EarlierRolesDisclosure items={earlier} />
    );

    const detailsList = Array.from(container.querySelectorAll("details"));
    expect(detailsList).toHaveLength(3);
    const toggleBtn = screen.getByRole("button", { name: "expand all" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleBtn);
    expect(detailsList.every((d) => d.open)).toBe(true);
    expect(
      screen.getByRole("button", { name: "collapse all" })
    ).toHaveAttribute("aria-expanded", "true");

    await user.click(screen.getByRole("button", { name: "collapse all" }));
    expect(detailsList.every((d) => !d.open)).toBe(true);

    // Individual summary toggle
    const hpSummary = detailsList[0].querySelector("summary")!;
    await user.click(hpSummary);
    expect(detailsList[0].open).toBe(true);
    expect(screen.getByRole("button", { name: "expand all" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );

    rerender(<EarlierRolesDisclosure items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders ProjectListItem in compact and detailed variants across link types", () => {
    render(
      <ul>
        <ProjectListItem project={SAMPLE_PROJECTS[0]} variant="detailed" />
        <ProjectListItem project={SAMPLE_PROJECTS[1]} variant="compact" />
        <ProjectListItem project={SAMPLE_PROJECTS[2]} variant="compact" />
      </ul>
    );

    expect(screen.getByRole("link", { name: "Scribe RS" })).toHaveAttribute(
      "href",
      "/projects/scribe"
    );
    expect(screen.getByRole("link", { name: /case study/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Demo Only" })).toHaveAttribute(
      "target",
      "_blank"
    );
    expect(screen.getByText("Plain Project")).toBeInTheDocument();
  });

  it("hides SelectedProjects when empty and renders when populated", () => {
    const { container, rerender } = render(
      <SelectedProjects projects={[]} />
    );
    expect(container.firstChild).toBeNull();

    rerender(
      <SelectedProjects index="03" projects={SAMPLE_PROJECTS.slice(0, 2)} />
    );
    expect(screen.getByText("03")).toBeInTheDocument();
    expect(screen.getByText("Scribe RS")).toBeInTheDocument();
  });

  it("hides RecentWriting when empty and renders when populated", () => {
    const { container, rerender } = render(<RecentWriting posts={[]} />);
    expect(container.firstChild).toBeNull();

    rerender(<RecentWriting index="04" posts={SAMPLE_POSTS} />);
    expect(screen.getByText("04")).toBeInTheDocument();
    expect(screen.getByText("First Engineering Post")).toBeInTheDocument();
    expect(screen.getByText("#aws")).toBeInTheDocument();
  });
});
