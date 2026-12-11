"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";
import { cn } from "@/lib/format";

interface CopyEmailButtonProps {
  email: string;
  variant?: "default" | "compact";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "default",
  className,
}: CopyEmailButtonProps) {
  const { copied, copy } = useCopyFeedback(2000);

  const handleCopy = async () => {
    const ok = await copy(email);
    if (!ok) {
      window.location.href = `mailto:${email}`;
    }
  };

  if (variant === "compact") {
    return (
      <div className={cn("flex items-center gap-1.5", className)}>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="inline-flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-border bg-bg-subtle/60 px-2 py-1.5 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent"
          title={`Copy ${email}`}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
              <span className="truncate text-accent">copied {email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
              <span className="truncate">{email}</span>
            </>
          )}
        </button>

        <a
          href={`mailto:${email}`}
          aria-label="Open mail client"
          title="Open mail client"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
        >
          <Mail className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      <button
        type="button"
        onClick={() => void handleCopy()}
        className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-bg-subtle px-3.5 py-2 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span className="text-accent">copied {email}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{email}</span>
          </>
        )}
      </button>

      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
      >
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        <span>open mail</span>
      </a>
    </div>
  );
}
