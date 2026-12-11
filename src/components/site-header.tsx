"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";
import { cn } from "@/lib/format";
import { requestOpenCommandPalette } from "@/lib/palette-events";
import { getBreadcrumbSegments, isNavLinkActive } from "@/lib/routes";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
  { href: "/#contact", label: "contact" },
] as const;

export interface SiteHeaderProps {
  shortHandle: string;
}

export function SiteHeader({ shortHandle }: SiteHeaderProps) {
  const pathname = usePathname() ?? "/";
  const segments = getBreadcrumbSegments(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-5 sm:px-6">
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center font-mono text-xs sm:text-[13px]"
        >
          <Link
            href="/"
            className="shrink-0 font-medium text-fg transition-colors hover:text-accent"
          >
            ~/{shortHandle}
          </Link>
          {segments.map((segment, idx) => {
            const isLast = idx === segments.length - 1;
            return (
              <span key={segment.href} className="flex min-w-0 items-center">
                <span className="mx-1 text-fg-subtle" aria-hidden="true">
                  /
                </span>
                {isLast ? (
                  <span className="truncate text-fg-muted" aria-current="page">
                    {segment.label}
                  </span>
                ) : (
                  <Link
                    href={segment.href}
                    className="shrink-0 text-fg-muted transition-colors hover:text-accent"
                  >
                    {segment.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-mono text-xs transition-colors",
                  isNavLinkActive(pathname, item.href)
                    ? "text-accent"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <span className="h-3.5 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={requestOpenCommandPalette}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-bg-subtle/60 px-2 font-mono text-[11px] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            aria-label="Open command palette"
            title="Command palette (⌘K)"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K</span>
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
