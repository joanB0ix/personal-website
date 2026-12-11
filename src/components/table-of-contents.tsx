"use client";

import { useEffect, useState } from "react";
import type { HeadingItem } from "@/lib/content";
import { cn } from "@/lib/format";

interface TableOfContentsProps {
  headings: HeadingItem[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibleIds = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleIds.add(entry.target.id);
          } else {
            visibleIds.delete(entry.target.id);
          }
        }

        const firstVisible = headings.find((heading) =>
          visibleIds.has(heading.id)
        );
        if (firstVisible) {
          setActiveId(firstVisible.id);
        }
      },
      { rootMargin: "-88px 0px -70% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  const resolvedActiveId = headings.some((h) => h.id === activeId)
    ? activeId
    : (headings[0]?.id ?? "");

  return (
    <nav
      aria-label="Table of contents"
      className="mt-6 border-t border-border pt-5"
    >
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
        on this page
      </div>
      <ul className="space-y-2 border-l border-border pl-3.5 text-xs leading-snug">
        {headings.map((heading) => {
          const isActive = resolvedActiveId === heading.id;
          return (
            <li
              key={heading.id}
              className={heading.level === 3 ? "pl-3" : undefined}
            >
              <a
                href={`#${heading.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "block transition-colors",
                  isActive
                    ? "font-medium text-accent"
                    : "text-fg-subtle hover:text-fg"
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
