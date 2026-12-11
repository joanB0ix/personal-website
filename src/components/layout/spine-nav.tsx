"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { cn } from "@/lib/format";
import { isNavLinkActive } from "@/lib/routes";
import { ExternalLink } from "@/components/ui/external-link";

export interface SpineSectionLink {
  index: string;
  id: string;
  label: string;
}

export interface SpineNavProps {
  mode: "home" | "subpage";
  pathname?: string;
  sections?: readonly SpineSectionLink[];
  hasProjects: boolean;
  hasPosts: boolean;
  githubUrl: string;
}

/** Vertical navigation in the desktop spine, with CSS/IntersectionObserver scrollspy on home. */
export function SpineNav({
  mode,
  pathname = "/",
  sections = [],
  hasProjects,
  hasPosts,
  githubUrl,
}: SpineNavProps) {
  const scrollNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mode !== "home") return;
    const navEl = scrollNavRef.current;
    if (!navEl || sections.length === 0) return;

    const anchors = Array.from(
      navEl.querySelectorAll<HTMLAnchorElement>("a[href^='#']")
    );

    const supportsNative =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("scroll-target-group: auto");

    if (supportsNative) {
      const syncAriaCurrent = () => {
        let currentLink: HTMLAnchorElement | null = null;
        try {
          currentLink =
            navEl.querySelector<HTMLAnchorElement>("a:target-current");
        } catch {
          currentLink = null;
        }
        anchors.forEach((link) => {
          link.setAttribute(
            "aria-current",
            link === currentLink ? "true" : "false"
          );
        });
      };

      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const setActiveSection = (id: string) => {
      anchors.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("target-current", isActive);
        link.setAttribute("aria-current", isActive ? "true" : "false");
      });
    };

    setActiveSection(sections[0].id);

    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (targets.length === 0 || typeof IntersectionObserver === "undefined") {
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
        const firstVisible = sections.find((section) =>
          visibleIds.has(section.id)
        );
        if (firstVisible) {
          setActiveSection(firstVisible.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mode, sections]);

  if (mode === "subpage") {
    const subpageLinks = [
      { href: "/", label: "home", active: pathname === "/" },
      {
        href: "/projects",
        label: "projects",
        active: isNavLinkActive(pathname, "/projects"),
      },
      {
        href: "/blog",
        label: "writing",
        active: isNavLinkActive(pathname, "/blog"),
      },
    ];

    return (
      <nav aria-label="Primary" className="space-y-1.5 font-mono text-xs">
        {subpageLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2.5 py-1 transition-colors",
              item.active
                ? "font-medium text-fg"
                : "text-fg-muted hover:text-fg"
            )}
          >
            <span
              className={cn(
                "inline-block h-[1.5px] transition-all",
                item.active ? "w-4 bg-accent" : "w-2 bg-border-strong"
              )}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </Link>
        ))}
        <Link
          href="/rss.xml"
          prefetch={false}
          className="flex items-center gap-2.5 py-1 text-fg-subtle transition-colors hover:text-accent"
        >
          <span className="inline-block h-[1.5px] w-2 bg-border" aria-hidden="true" />
          <span className="inline-flex items-center gap-1">
            <Rss className="h-3 w-3" aria-hidden="true" />
            <span>rss.xml</span>
          </span>
        </Link>
      </nav>
    );
  }

  return (
    <div className="space-y-4">
      <nav
        ref={scrollNavRef}
        aria-label="Page sections"
        className="spine-scrollspy space-y-1.5 font-mono text-xs"
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="flex items-center gap-2.5 py-1 text-fg-muted transition-colors hover:text-fg"
          >
            <span className="spine-nav-indicator shrink-0" aria-hidden="true" />
            <span className="spine-nav-index text-[11px] text-fg-subtle">
              {section.index}
            </span>
            <span>{section.label}</span>
          </a>
        ))}
      </nav>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-fg-subtle">
        {hasProjects ? (
          <Link href="/projects" className="transition-colors hover:text-accent">
            projects
          </Link>
        ) : null}
        {hasPosts ? (
          <Link href="/blog" className="transition-colors hover:text-accent">
            writing
          </Link>
        ) : null}
        <ExternalLink
          href={githubUrl}
          className="inline-flex items-center gap-0.5 transition-colors hover:text-accent"
        >
          <span>github</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </ExternalLink>
        <Link
          href="/rss.xml"
          prefetch={false}
          className="inline-flex items-center gap-1 transition-colors hover:text-accent"
        >
          <Rss className="h-3 w-3" aria-hidden="true" />
          <span>rss</span>
        </Link>
      </div>
    </div>
  );
}
