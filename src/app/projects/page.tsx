import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { getAllProjects } from "@/lib/content";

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
      <header className="mb-12 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          ~/projects
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-fg">
          Projects
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-7 text-fg-muted">
          A mix of production systems, developer tools, and interactive
          experiments. Flagship builds include deeper architectural write-ups.
        </p>
      </header>

      {projects.length === 0 ? (
        <div className="rounded-md border border-border bg-bg-subtle/40 px-6 py-10">
          <p className="font-mono text-xs text-accent">
            {"//"} nothing shipped here yet
          </p>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-fg-muted">
            New personal projects and experiments are currently underway. Check
            back soon or browse my{" "}
            <a
              href={siteConfig.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              GitHub profile
            </a>
            .
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border border-b border-border">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="grid gap-2 py-7 first:pt-0 sm:grid-cols-[80px_1fr] sm:gap-6"
            >
              <div className="font-mono text-xs text-fg-subtle sm:pt-1">
                <div>{project.year}</div>
                <div className="mt-0.5 text-[11px]">{project.role}</div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-fg">
                    {project.hasCaseStudy ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    ) : project.live ?? project.github ? (
                      <a
                        href={project.live ?? project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h2>

                  <div className="flex items-center gap-3 font-mono text-xs text-fg-muted">
                    {project.hasCaseStudy ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-0.5 text-accent transition-opacity hover:opacity-80"
                      >
                        <span>case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : null}
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
                      >
                        <span>live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
                      >
                        <span>github</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-border bg-bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
