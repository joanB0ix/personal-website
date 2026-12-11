import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HeadingItem } from "@/lib/content";
import { BackLink } from "@/components/ui/back-link";
import { ExternalLink } from "@/components/ui/external-link";
import { TagBadge } from "@/components/ui/tag-badge";
import { TableOfContents } from "@/components/table-of-contents";
import { ThemeToggle } from "@/components/theme-toggle";
import { PaletteTrigger } from "@/components/layout/palette-trigger";

export interface ReadingMetaRow {
  label: string;
  value: string;
}

export interface ReadingExternalLink {
  label: string;
  href: string;
}

export interface ReadingSpineProps {
  shortHandle: string;
  backHref: string;
  backLabel: string;
  metaRows: readonly ReadingMetaRow[];
  badges?: readonly string[];
  externalLinks?: readonly ReadingExternalLink[];
  headings: HeadingItem[];
}

/** Focused left spine for long-form blog posts and project case studies. */
export function ReadingSpine({
  shortHandle,
  backHref,
  backLabel,
  metaRows,
  badges = [],
  externalLinks = [],
  headings,
}: ReadingSpineProps) {
  return (
    <aside
      aria-label="Article navigation and details"
      className="border-b border-border lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0"
    >
      {/* Compact mobile top bar */}
      <div className="flex h-13 items-center justify-between gap-4 px-5 sm:px-8 lg:hidden">
        <BackLink href={backHref} label={backLabel} />
        <div className="flex shrink-0 items-center gap-2">
          <PaletteTrigger variant="icon" />
          <ThemeToggle />
        </div>
      </div>

      {/* Desktop pinned reading spine */}
      <div className="hidden lg:flex lg:h-full lg:flex-col lg:justify-between lg:px-8 lg:py-10">
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <Link
            href="/"
            className="font-mono text-xs font-medium text-fg transition-colors hover:text-accent"
          >
            ~/{shortHandle}
          </Link>

          <div className="mt-4">
            <BackLink href={backHref} label={backLabel} />
          </div>

          {metaRows.length > 0 ? (
            <dl className="mt-6 space-y-2 border-t border-border pt-5 font-mono text-xs">
              {metaRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3"
                >
                  <dt className="text-fg-subtle">{row.label}</dt>
                  <dd className="text-right tabular-nums text-fg-muted">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {badges.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {badges.map((badge) => (
                <TagBadge key={badge}>{badge}</TagBadge>
              ))}
            </div>
          ) : null}

          {externalLinks.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs">
              {externalLinks.map((item) => (
                <ExternalLink
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ExternalLink>
              ))}
            </div>
          ) : null}

          <TableOfContents headings={headings} />
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
          <PaletteTrigger variant="pill" />
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
