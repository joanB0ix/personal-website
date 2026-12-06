"use client";

import { ArrowUpRight, Check, Link2 } from "lucide-react";
import { buildShareUrls } from "@/lib/share";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";
import { ExternalLink } from "@/components/ui/external-link";

interface ShareBarProps {
  title: string;
  url: string;
  label?: string;
}

export function ShareBar({
  title,
  url,
  label = "share this article",
}: ShareBarProps) {
  const { copied, copy } = useCopyFeedback(2000);
  const { xHref, linkedInHref } = buildShareUrls(title, url);

  const handleCopyLink = () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : url;
    void copy(shareUrl);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
      <span className="font-mono text-xs text-fg-subtle">{label}</span>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-subtle px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="text-accent">link copied</span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>copy link</span>
            </>
          )}
        </button>

        <ExternalLink
          href={xHref}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <span>post on x</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </ExternalLink>

        <ExternalLink
          href={linkedInHref}
          className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <span>linkedin</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </ExternalLink>
      </div>
    </div>
  );
}
