import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NowItem } from "@/data/site";
import { SectionHeader } from "@/components/section-header";
import { ExternalLink } from "@/components/ui/external-link";

export interface NowSectionProps {
  index?: string;
  items: readonly NowItem[];
}

/** Crisp hairline-divided strip showing current work, side builds, and writing focus. */
export function NowSection({ index = "01", items }: NowSectionProps) {
  return (
    <section
      id="now"
      tabIndex={-1}
      aria-label="Now"
      className="scroll-mt-12 pb-12 focus:outline-none"
    >
      <SectionHeader index={index} label="now" meta="madrid · active" />

      <ul className="divide-y divide-border border-b border-border">
        {items.map((item) => (
          <li
            key={item.label}
            className="grid gap-1.5 py-3.5 first:pt-0 sm:grid-cols-[112px_1fr] sm:items-baseline sm:gap-6"
          >
            <span className="font-mono text-xs text-accent">{item.label}</span>
            <p className="text-sm leading-relaxed text-fg-muted">
              {item.text}
              {item.link ? (
                <>
                  {" "}
                  {item.link.external ? (
                    <ExternalLink
                      href={item.link.href}
                      className="inline-flex items-center gap-0.5 font-mono text-xs text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </ExternalLink>
                  ) : (
                    <Link
                      href={item.link.href}
                      prefetch={!item.link.href.endsWith(".xml")}
                      className="font-mono text-xs text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {item.link.label}
                    </Link>
                  )}
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
