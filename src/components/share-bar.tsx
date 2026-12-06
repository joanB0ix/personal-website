"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Link2 } from "lucide-react";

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
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : url;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const xHref = `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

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

        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <span>post on x</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>

        <a
          href={linkedInHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <span>linkedin</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
