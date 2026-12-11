import type { ProjectMeta } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { ProjectListItem } from "@/components/sections/project-list-item";

interface SelectedProjectsProps {
  index?: string;
  projects: readonly ProjectMeta[];
}

export function SelectedProjects({
  index = "03",
  projects,
}: SelectedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      tabIndex={-1}
      aria-label="Selected Projects"
      className="scroll-mt-12 py-12 focus:outline-none"
    >
      <SectionHeader
        index={index}
        label="selected projects"
        actionHref="/projects"
        actionLabel="all projects"
      />

      <ul className="divide-y divide-border border-b border-border">
        {projects.map((project) => (
          <ProjectListItem
            key={project.slug}
            project={project}
            variant="compact"
          />
        ))}
      </ul>
    </section>
  );
}
