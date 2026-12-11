"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ExperienceItem } from "@/lib/site-types";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";

export interface EarlierRolesDisclosureProps {
  items: readonly ExperienceItem[];
}

/** Accessible non-exclusive <details> accordion for earlier internships and roles. */
export function EarlierRolesDisclosure({
  items,
}: EarlierRolesDisclosureProps) {
  const detailsRefs = useRef<Array<HTMLDetailsElement | null>>([]);
  const [allExpanded, setAllExpanded] = useState(false);

  if (items.length === 0) return null;

  const syncExpandedState = () => {
    const active = detailsRefs.current.slice(0, items.length);
    const everyOpen =
      active.length > 0 && active.every((el) => el?.open === true);
    setAllExpanded(everyOpen);
  };

  const handleToggleAll = () => {
    const nextOpen = !allExpanded;
    for (let idx = 0; idx < items.length; idx++) {
      const el = detailsRefs.current[idx];
      if (el) el.open = nextOpen;
    }
    setAllExpanded(nextOpen);
  };

  return (
    <div className="mt-12">
      <div className="mb-2 flex items-baseline justify-between gap-4 border-b border-border pb-2.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
          earlier roles (2021 - 2023)
        </span>
        <button
          type="button"
          onClick={handleToggleAll}
          aria-expanded={allExpanded}
          className="font-mono text-[11px] text-fg-muted transition-colors hover:text-accent"
        >
          {allExpanded ? "collapse all" : "expand all"}
        </button>
      </div>

      <div>
        {items.map((item, idx) => {
          const primaryRole = item.roles[0];
          const stack = Array.from(
            new Set(item.roles.flatMap((role) => role.stack))
          );

          return (
            <details
              key={`${item.company}-${item.period}`}
              ref={(el) => {
                detailsRefs.current[idx] = el;
              }}
              onToggle={syncExpandedState}
              className="experience-disclosure border-b border-border"
            >
              <summary className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5 text-left transition-colors hover:bg-bg-subtle/40 sm:flex-nowrap">
                <span className="flex min-w-0 items-center gap-2.5">
                  <ChevronDown
                    className="disclosure-chevron h-3.5 w-3.5 shrink-0 text-fg-subtle"
                    aria-hidden="true"
                  />
                  <span className="w-20 shrink-0 font-mono text-xs tabular-nums text-fg-subtle">
                    {item.compactPeriod ?? item.period}
                  </span>
                  <span className="font-serif text-base font-medium text-fg">
                    {item.company}
                  </span>
                  <span className="truncate font-mono text-xs text-fg-muted">
                    {primaryRole?.title}
                  </span>
                </span>

                {primaryRole?.headlineMetric ? (
                  <span className="pl-6 font-mono text-[11px] tabular-nums text-fg-subtle sm:shrink-0 sm:pl-0">
                    {primaryRole.headlineMetric}
                  </span>
                ) : null}
              </summary>

              <div className="space-y-3 pt-1 pb-5 pl-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-fg-subtle">
                  <span>
                    {[item.period, item.location, primaryRole?.workMode]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                  {item.url ? (
                    <ExternalLink
                      href={item.url}
                      className="inline-flex items-center gap-0.5 text-fg-muted transition-colors hover:text-accent"
                    >
                      <span>{item.company.toLowerCase()}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </ExternalLink>
                  ) : null}
                </div>

                {item.roles.map((role) => (
                  <ul
                    key={`${role.title}-${role.period}`}
                    className="space-y-2.5"
                  >
                    {role.highlights.map((highlight) => (
                      <li
                        key={highlight.label}
                        className="grid gap-1 sm:grid-cols-[120px_1fr] sm:gap-4"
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
                ))}

                {stack.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {stack.map((tech) => (
                      <TagBadge key={tech}>{tech}</TagBadge>
                    ))}
                  </div>
                ) : null}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
