import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  resolveProjectPrimaryLink,
  type ProjectMeta,
} from "@/lib/content";
import { cn } from "@/lib/format";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";

interface ProjectListItemProps {
  project: ProjectMeta;
  variant?: "compact" | "detailed";
}

export function ProjectListItem({
  project,
  variant = "compact",
}: ProjectListItemProps) {
  const primaryLink = resolveProjectPrimaryLink(project);
  const isDetailed = variant === "detailed";
  const Heading = isDetailed ? "h2" : "h3";

  return (
    <li
      className={cn(
        "grid gap-2 first:pt-0 sm:gap-6",
        isDetailed
          ? "py-7 sm:grid-cols-[80px_1fr]"
          : "py-5 sm:grid-cols-[72px_1fr]"
      )}
    >
      <div className="font-mono text-xs text-fg-subtle sm:pt-1">
        <div>{project.year}</div>
        {isDetailed ? (
          <div className="mt-0.5 text-[11px]">{project.role}</div>
        ) : null}
      </div>

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <Heading
            className={cn(
              "font-serif font-medium tracking-tight text-fg",
              isDetailed ? "text-2xl" : "text-xl"
            )}
          >
            {primaryLink ? (
              primaryLink.external ? (
                <ExternalLink
                  href={primaryLink.href}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </ExternalLink>
              ) : (
                <Link
                  href={primaryLink.href}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              )
            ) : (
              project.title
            )}
          </Heading>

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
              <ExternalLink
                href={project.live}
                className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
              >
                <span>live</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ExternalLink>
            ) : null}
            {project.github ? (
              <ExternalLink
                href={project.github}
                className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
              >
                <span>{isDetailed ? "github" : "code"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ExternalLink>
            ) : null}
          </div>
        </div>

        <p
          className={cn(
            "text-sm leading-relaxed text-fg-muted",
            isDetailed ? "mt-2" : "mt-1.5"
          )}
        >
          {project.summary}
        </p>

        <div
          className={cn(
            "flex flex-wrap gap-1.5",
            isDetailed ? "mt-4" : "mt-3"
          )}
        >
          {project.stack.map((tech) => (
            <TagBadge
              key={tech}
              variant={isDetailed ? "bordered" : "plain"}
            >
              {tech}
            </TagBadge>
          ))}
        </div>
      </div>
    </li>
  );
}
