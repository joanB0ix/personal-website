import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { getAllProjects } from "@/lib/content";
import { PageHeader } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { ExternalLink } from "@/components/ui/external-link";
import { ProjectListItem } from "@/components/sections/project-list-item";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected software engineering projects, developer tools, and technical case studies.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-18">
      <PageHeader
        kicker="~/projects"
        title="Projects"
        description="Personal projects and experiments. Larger builds include notes on how they were designed and built."
      />

      {projects.length === 0 ? (
        <EmptyState label="nothing shipped here yet" className="px-6 py-10">
          No projects posted here yet. I am working on new personal builds and
          will add them as they ship. You can also check my{" "}
          <ExternalLink
            href={siteConfig.socials[0].href}
            className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            GitHub profile
          </ExternalLink>
          .
        </EmptyState>
      ) : (
        <ul className="divide-y divide-border border-b border-border">
          {projects.map((project) => (
            <ProjectListItem
              key={project.slug}
              project={project}
              variant="detailed"
            />
          ))}
        </ul>
      )}
    </div>
  );
}
