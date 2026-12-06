import type { ProjectMeta } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { ProjectListItem } from "@/components/sections/project-list-item";
import { EmptyState } from "@/components/ui/empty-state";
import { ExternalLink } from "@/components/ui/external-link";

interface SelectedProjectsProps {
  projects: readonly ProjectMeta[];
  githubUrl: string;
}

export function SelectedProjects({
  projects,
  githubUrl,
}: SelectedProjectsProps) {
  return (
    <section
      id="projects"
      aria-label="Selected Projects"
      className="scroll-mt-20 py-12"
    >
      <SectionHeader
        index="02"
        label="selected projects"
        actionHref="/projects"
        actionLabel="all projects"
      />

      {projects.length === 0 ? (
        <EmptyState label="in progress">
          No projects posted here yet. I am working on new personal builds and
          will add them as they ship. In the meantime, you can check my{" "}
          <ExternalLink
            href={githubUrl}
            className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            GitHub
          </ExternalLink>
          .
        </EmptyState>
      ) : (
        <ul className="divide-y divide-border border-b border-border">
          {projects.map((project) => (
            <ProjectListItem
              key={project.slug}
              project={project}
              variant="compact"
            />
          ))}
        </ul>
      )}
    </section>
  );
}
