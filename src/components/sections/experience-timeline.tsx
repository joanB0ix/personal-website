import type { ExperienceItem } from "@/data/site";
import { cn } from "@/lib/format";
import { SectionHeader } from "@/components/section-header";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";

interface ExperienceTimelineProps {
  items: readonly ExperienceItem[];
  resumeUrl?: string;
}

export function ExperienceTimeline({
  items,
  resumeUrl,
}: ExperienceTimelineProps) {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="scroll-mt-20 py-12"
    >
      <SectionHeader
        index="01"
        label="experience"
        actionHref={resumeUrl}
        actionLabel={resumeUrl ? "resume.pdf" : undefined}
      />

      <ol className="space-y-12">
        {items.map((item) => {
          const hasMultipleRoles = item.roles.length > 1;
          return (
            <li
              key={`${item.company}-${item.period}`}
              className="grid gap-3 sm:grid-cols-[150px_1fr] sm:gap-8"
            >
              <div className="font-mono text-xs text-fg-subtle sm:pt-1">
                <div>{item.period}</div>
                <div className="mt-0.5 text-[11px]">{item.location}</div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-fg">
                    {item.url ? (
                      <ExternalLink
                        href={item.url}
                        className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.company}
                      </ExternalLink>
                    ) : (
                      <span>{item.company}</span>
                    )}
                  </h3>
                  {item.department ? (
                    <span className="font-mono text-xs text-fg-subtle">
                      {item.department}
                    </span>
                  ) : null}
                </div>

                <div
                  className={cn(
                    hasMultipleRoles
                      ? "mt-4 space-y-7 border-l border-border pl-5"
                      : "mt-2 space-y-4"
                  )}
                >
                  {item.roles.map((role, roleIdx) => (
                    <div
                      key={`${role.title}-${role.period}`}
                      className="relative"
                    >
                      {hasMultipleRoles ? (
                        <span
                          className={cn(
                            "absolute top-1.5 -left-[25px] h-2 w-2 rounded-full border",
                            roleIdx === 0
                              ? "border-accent bg-accent"
                              : "border-border-strong bg-bg"
                          )}
                          aria-hidden="true"
                        />
                      ) : null}

                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <h4 className="text-[15px] font-medium text-fg">
                          {role.title}
                        </h4>
                        <span className="font-mono text-[11px] text-fg-subtle">
                          {[
                            hasMultipleRoles ? role.period : null,
                            role.workMode ?? null,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </div>

                      <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                        {role.summary}
                      </p>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg-muted">
                        {role.highlights.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {role.stack.map((tech) => (
                          <TagBadge key={tech}>{tech}</TagBadge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
