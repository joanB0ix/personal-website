import type { ExperienceItem } from "@/data/site";
import { cn } from "@/lib/format";
import { SectionHeader } from "@/components/section-header";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";
import { EarlierRolesDisclosure } from "@/components/sections/earlier-roles-disclosure";

interface ExperienceTimelineProps {
  index?: string;
  items: readonly ExperienceItem[];
  resumeUrl?: string;
}

export function ExperienceTimeline({
  index = "02",
  items,
  resumeUrl,
}: ExperienceTimelineProps) {
  const hasFeaturedFlag = items.some((item) => item.featured !== undefined);
  const featuredItems = hasFeaturedFlag
    ? items.filter((item) => item.featured !== false)
    : items;
  const earlierItems = items.filter((item) => item.featured === false);

  return (
    <section
      id="experience"
      tabIndex={-1}
      aria-label="Experience"
      className="scroll-mt-12 py-12 focus:outline-none"
    >
      <SectionHeader
        index={index}
        label="experience"
        actionHref={resumeUrl}
        actionLabel={resumeUrl ? "resume.pdf" : undefined}
      />

      <ol className="space-y-12">
        {featuredItems.map((item) => {
          const companyStack = Array.from(
            new Set(item.roles.flatMap((role) => role.stack))
          );

          return (
            <li key={`${item.company}-${item.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-fg">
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

                <span className="font-mono text-xs tabular-nums text-fg-subtle">
                  {item.period} · {item.location}
                </span>
              </div>

              <div className="mt-5 space-y-8 border-l border-border pl-5">
                {item.roles.map((role, roleIdx) => (
                  <div
                    key={`${role.title}-${role.period}`}
                    className="relative"
                  >
                    <span
                      className={cn(
                        "absolute top-1.5 -left-[25px] h-2 w-2 rounded-full border",
                        roleIdx === 0
                          ? "border-accent bg-accent"
                          : "border-border-strong bg-bg"
                      )}
                      aria-hidden="true"
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h4 className="text-[15px] font-medium text-fg">
                        {role.title}
                      </h4>
                      <span className="font-mono text-[11px] tabular-nums text-fg-subtle">
                        {[role.period, role.workMode]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-3">
                      {role.highlights.map((highlight) => (
                        <li
                          key={highlight.label}
                          className="grid gap-1 sm:grid-cols-[132px_1fr] sm:gap-4"
                        >
                          <span className="font-mono text-[11px] text-accent sm:pt-0.5">
                            {highlight.label}
                          </span>
                          <span className="text-sm leading-relaxed text-fg-muted">
                            {highlight.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {companyStack.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-1.5 pl-5">
                  {companyStack.map((tech) => (
                    <TagBadge key={tech}>{tech}</TagBadge>
                  ))}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      <EarlierRolesDisclosure items={earlierItems} />
    </section>
  );
}
