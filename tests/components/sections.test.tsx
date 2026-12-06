import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/site";
import { HeroMasthead } from "@/components/sections/hero-masthead";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { ProjectListItem } from "@/components/sections/project-list-item";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { RecentWriting } from "@/components/sections/recent-writing";
import { ContactSection } from "@/components/sections/contact-section";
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
  it("renders HeroMasthead with name, role, tagline, and quick links", () => {
    render(
      <HeroMasthead
        name={siteConfig.name}
        role={siteConfig.role}
        location={siteConfig.location}
        availability={siteConfig.availability}
        tagline={siteConfig.tagline}
        about={siteConfig.about}
      />
    );

    expect(
      screen.getByRole("heading", { level: 1, name: siteConfig.name })
    ).toBeInTheDocument();
    expect(screen.getByText(siteConfig.role)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /explore projects/i })).toBeInTheDocument();
  });

  it("renders ExperienceTimeline with grouped roles and optional resume link", () => {
    const { rerender } = render(
      <ExperienceTimeline items={siteConfig.experience} />
    );
    expect(screen.getByText("Software Development Engineer II")).toBeInTheDocument();
    expect(screen.getByText("Software Development Engineer I")).toBeInTheDocument();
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

  it("renders SelectedProjects empty and populated states", () => {
    const { rerender } = render(
      <SelectedProjects projects={[]} githubUrl="https://github.com/joanB0ix" />
    );
    expect(screen.getByText("// in progress")).toBeInTheDocument();

    rerender(
      <SelectedProjects
        projects={SAMPLE_PROJECTS.slice(0, 2)}
        githubUrl="https://github.com/joanB0ix"
      />
    );
    expect(screen.getByText("Scribe RS")).toBeInTheDocument();
  });

  it("renders RecentWriting empty and populated states", () => {
    const { rerender } = render(<RecentWriting posts={[]} />);
    expect(screen.getByText("// no posts yet")).toBeInTheDocument();

    rerender(<RecentWriting posts={SAMPLE_POSTS} />);
    expect(screen.getByText("First Engineering Post")).toBeInTheDocument();
    expect(screen.getByText("#aws")).toBeInTheDocument();
  });

  it("renders ContactSection with and without resumeUrl", () => {
    const { rerender } = render(
      <ContactSection email={siteConfig.email} socials={siteConfig.socials} />
    );
    expect(screen.getByText("in/joanboixavalos")).toBeInTheDocument();
    expect(screen.queryByText("download pdf")).not.toBeInTheDocument();

    rerender(
      <ContactSection
        email={siteConfig.email}
        socials={siteConfig.socials}
        resumeUrl="/resume.pdf"
      />
    );
    expect(screen.getByText("download pdf")).toBeInTheDocument();
  });
});
