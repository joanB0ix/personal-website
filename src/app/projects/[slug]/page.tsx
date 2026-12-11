import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getCaseStudyProjects, getProjectBySlug } from "@/lib/content";
import { buildAbsoluteUrl } from "@/lib/format";
import { buildStaticSlugParams, isPlaceholderSlug } from "@/lib/routes";
import { ReadingSpine } from "@/components/layout/reading-spine";
import { SplitShell } from "@/components/layout/split-shell";
import { MdxContent } from "@/components/mdx/mdx-content";
import { ShareBar } from "@/components/share-bar";
import { SiteFooter } from "@/components/site-footer";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return buildStaticSlugParams(
    getCaseStudyProjects().map((project) => project.slug)
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isPlaceholderSlug(slug)) return {};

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
      url: buildAbsoluteUrl(siteConfig.url, `/projects/${project.slug}`),
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  if (isPlaceholderSlug(slug)) {
    notFound();
  }

  const project = getProjectBySlug(slug);
  if (!project || !project.hasCaseStudy) {
    notFound();
  }

  const canonicalUrl = buildAbsoluteUrl(
    siteConfig.url,
    `/projects/${project.slug}`
  );

  const externalLinks = [
    ...(project.live ? [{ label: "live demo", href: project.live }] : []),
    ...(project.github ? [{ label: "source code", href: project.github }] : []),
  ];

  return (
    <SplitShell
      spine={
        <ReadingSpine
          shortHandle={siteConfig.shortHandle}
          backHref="/projects"
          backLabel="back to projects"
          metaRows={[
            { label: "year", value: project.year },
            { label: "role", value: project.role },
            {
              label: "reading time",
              value: `${project.readingTimeMinutes} min`,
            },
          ]}
          badges={project.stack}
          externalLinks={externalLinks}
          headings={project.headings}
        />
      }
      footer={<SiteFooter />}
    >
      <article className="min-w-0">
        <header className="border-b border-border pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle lg:hidden">
            <span className="text-accent">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span>{project.readingTimeMinutes} min read</span>
          </div>

          <h1 className="font-serif text-4xl font-medium tracking-tight text-fg sm:text-[2.65rem] sm:leading-[1.12]">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:hidden">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <TagBadge key={tech}>{tech}</TagBadge>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              {project.live ? (
                <ExternalLink
                  href={project.live}
                  className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                >
                  <span>live demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ExternalLink>
              ) : null}
              {project.github ? (
                <ExternalLink
                  href={project.github}
                  className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
                >
                  <span>source code</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ExternalLink>
              ) : null}
            </div>
          </div>
        </header>

        <div className="py-10">
          <MdxContent source={project.content} />
        </div>

        <ShareBar
          title={`${project.title} | Case Study`}
          url={canonicalUrl}
          label="share this case study"
        />
      </article>
    </SplitShell>
  );
}
