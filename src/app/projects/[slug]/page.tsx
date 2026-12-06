import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getCaseStudyProjects, getProjectBySlug } from "@/lib/content";
import { MdxContent } from "@/components/mdx/mdx-content";
import { ShareBar } from "@/components/share-bar";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getCaseStudyProjects();
  if (projects.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "__placeholder__") return {};
  const project = getProjectBySlug(slug);
  if (!project || !project.hasCaseStudy) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  if (slug === "__placeholder__") {
    notFound();
  }
  const project = getProjectBySlug(slug);

  if (!project || !project.hasCaseStudy) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/projects/${project.slug}`;

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12 pb-8 sm:px-6 sm:pt-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>back to projects</span>
      </Link>

      <header className="mt-6 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
          <span className="text-accent">{project.year}</span>
          <span aria-hidden="true">·</span>
          <span>{project.role}</span>
          <span aria-hidden="true">·</span>
          <span>{project.readingTimeMinutes} min read</span>
        </div>

        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-fg sm:text-[2.65rem] sm:leading-[1.12]">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-fg-muted">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
              >
                <span>live demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
              >
                <span>source code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <div className="py-10">
        <MdxContent source={project.content} />
      </div>

      <ShareBar
        title={`${project.title} — Case Study`}
        url={canonicalUrl}
        label="share this case study"
      />
    </article>
  );
}
