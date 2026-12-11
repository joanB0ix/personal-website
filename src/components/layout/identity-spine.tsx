import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import type { SocialLink } from "@/data/site";
import { cn } from "@/lib/format";
import { getBreadcrumbSegments } from "@/lib/routes";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExternalLink } from "@/components/ui/external-link";
import { MadridClock } from "@/components/layout/madrid-clock";
import { PaletteTrigger } from "@/components/layout/palette-trigger";
import { SpineNav, type SpineSectionLink } from "@/components/layout/spine-nav";

export interface IdentitySpineProps {
  name: string;
  shortHandle: string;
  roleLine: string;
  location: string;
  timeZone: string;
  avatarUrl: string;
  bio: string;
  email: string;
  socials: readonly SocialLink[];
  resumeUrl?: string;
  isHome?: boolean;
  pathname?: string;
  sections?: readonly SpineSectionLink[];
  hasProjects: boolean;
  hasPosts: boolean;
}

function SocialLinksRow({
  socials,
  resumeUrl,
}: {
  socials: readonly SocialLink[];
  resumeUrl?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 font-mono text-[11px] text-fg-muted">
      {socials.map((social) => (
        <ExternalLink
          key={social.label}
          href={social.href}
          className="inline-flex items-center gap-0.5 transition-colors hover:text-accent"
        >
          <span>{social.shortLabel}</span>
          <ArrowUpRight className="h-3 w-3 text-fg-subtle" aria-hidden="true" />
        </ExternalLink>
      ))}
      {resumeUrl ? (
        <a
          href={resumeUrl}
          className="inline-flex items-center gap-1 text-fg transition-colors hover:text-accent"
        >
          <FileDown className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>resume.pdf</span>
        </a>
      ) : null}
    </div>
  );
}

/** Persistent left spine on desktop and responsive header/masthead on mobile. */
export function IdentitySpine({
  name,
  shortHandle,
  roleLine,
  location,
  timeZone,
  avatarUrl,
  bio,
  email,
  socials,
  resumeUrl,
  isHome = false,
  pathname = "/",
  sections = [],
  hasProjects,
  hasPosts,
}: IdentitySpineProps) {
  const segments = getBreadcrumbSegments(pathname);
  const githubUrl = socials[0]?.href ?? "https://github.com/joanB0ix";

  return (
    <aside
      aria-label="Profile and navigation"
      className="border-b border-border lg:sticky lg:top-0 lg:h-dvh lg:border-r lg:border-b-0"
    >
      {/* Compact single-row bar on mobile subpages */}
      {!isHome ? (
        <div className="flex h-13 items-center justify-between gap-4 px-5 sm:px-8 lg:hidden">
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center font-mono text-xs"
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

          <div className="flex shrink-0 items-center gap-2">
            <PaletteTrigger variant="icon" />
            <ThemeToggle />
          </div>
        </div>
      ) : null}

      {/* Full identity spine: always rendered on desktop, also top masthead on mobile home */}
      <div
        className={cn(
          "px-5 py-7 sm:px-8 lg:flex lg:h-full lg:flex-col lg:justify-between lg:overflow-y-auto lg:px-8 lg:py-10",
          !isHome && "hidden"
        )}
      >
        <div>
          {isHome ? (
            <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
              <div className="flex min-w-0 items-center gap-2.5">
                <Link
                  href="/"
                  className="font-mono text-xs font-medium text-fg"
                >
                  ~/{shortHandle}
                </Link>
                <span className="text-fg-subtle" aria-hidden="true">
                  ·
                </span>
                <MadridClock location={location} timeZone={timeZone} />
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <PaletteTrigger variant="icon" />
                <ThemeToggle />
              </div>
            </div>
          ) : null}

          <div className="flex items-center gap-3.5">
            <Image
              src={avatarUrl}
              alt={name}
              width={44}
              height={44}
              unoptimized
              priority
              className="h-11 w-11 shrink-0 rounded-full border border-border-strong object-cover"
            />
            <div className="min-w-0">
              <Link
                href="/"
                className={cn(
                  "font-mono text-xs font-medium text-fg transition-colors hover:text-accent",
                  isHome ? "hidden lg:block" : "block"
                )}
              >
                ~/{shortHandle}
              </Link>
              {isHome ? (
                <p className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted lg:hidden">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{roleLine}</span>
                </p>
              ) : null}
              <MadridClock
                location={location}
                timeZone={timeZone}
                className="mt-0.5 hidden lg:block"
              />
            </div>
          </div>

          {isHome ? (
            <h1
              id="intro-heading"
              className="mt-4 font-serif text-[1.85rem] leading-[1.15] font-medium tracking-tight text-fg"
            >
              {name}
            </h1>
          ) : (
            <Link
              href="/"
              className="mt-4 block font-serif text-[1.85rem] leading-[1.15] font-medium tracking-tight text-fg transition-colors hover:text-accent"
            >
              {name}
            </Link>
          )}

          <p
            className={cn(
              "mt-1.5 items-center gap-2 font-mono text-xs text-fg-muted",
              isHome ? "hidden lg:inline-flex" : "inline-flex"
            )}
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{roleLine}</span>
          </p>

          <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-fg-muted">
            {bio}
          </p>

          {/* Mobile home quick contact & socials */}
          {isHome ? (
            <div className="mt-5 space-y-3 border-t border-border pt-4 lg:hidden">
              <CopyEmailButton email={email} variant="compact" />
              <SocialLinksRow socials={socials} resumeUrl={resumeUrl} />
            </div>
          ) : null}

          {/* Desktop vertical navigation */}
          <div className="mt-6 hidden border-t border-border pt-5 lg:block">
            <SpineNav
              mode={isHome ? "home" : "subpage"}
              pathname={pathname}
              sections={sections}
              hasProjects={hasProjects}
              hasPosts={hasPosts}
              githubUrl={githubUrl}
            />
          </div>
        </div>

        {/* Desktop pinned bottom contact & controls */}
        <div
          id={isHome ? "contact" : undefined}
          className="mt-6 hidden space-y-3 border-t border-border pt-5 lg:block"
        >
          <CopyEmailButton email={email} variant="compact" />
          <SocialLinksRow socials={socials} resumeUrl={resumeUrl} />
          <div className="flex items-center justify-between gap-2 pt-1">
            <PaletteTrigger variant="pill" />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </aside>
  );
}
