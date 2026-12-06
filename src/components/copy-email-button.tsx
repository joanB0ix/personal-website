"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useCopyFeedback } from "@/hooks/use-copy-feedback";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { copied, copy } = useCopyFeedback(2000);

  const handleCopy = async () => {
    const ok = await copy(email);
    if (!ok) {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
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
