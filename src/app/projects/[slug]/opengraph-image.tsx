import { getCaseStudyProjects, getProjectBySlug } from "@/lib/content";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Project case study preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const projects = getCaseStudyProjects();
  if (projects.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return renderOgCard({
      kicker: "~/projects",
      title: "Project",
      subtitle: "Software engineering portfolio and case studies.",
    });
  }

  return renderOgCard({
    kicker: "~/projects",
    title: project.title,
    subtitle: project.summary,
    meta: `${project.year} · ${project.role}`,
  });
}
