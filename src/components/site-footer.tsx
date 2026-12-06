import Link from "next/link";
import { Rss } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ExternalLink } from "@/components/ui/external-link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
          <span>© 2026 {siteConfig.name}</span>
          <span aria-hidden="true">·</span>
          <span>Press ⌘K to navigate</span>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-fg-muted">
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <Rss className="h-3 w-3" aria-hidden="true" />
            <span>rss.xml</span>
          </Link>
          <ExternalLink
            href={siteConfig.socials[0].href}
            className="transition-colors hover:text-accent"
          >
            github
          </ExternalLink>
          <Link href="/blog" className="transition-colors hover:text-accent">
            writing
          </Link>
        </div>
      </div>
    </footer>
  );
}
