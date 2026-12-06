"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

type PreProps = React.ComponentPropsWithoutRef<"pre">;

export function CodeBlock({ children, className, ...props }: PreProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.innerText;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission failures
    }
  };

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded border border-border bg-bg-elevated/90 px-2 py-1 font-mono text-[11px] text-fg-muted opacity-0 backdrop-blur-sm transition-all hover:border-border-strong hover:text-fg focus-visible:opacity-100 group-hover:opacity-100"
        aria-label="Copy code to clipboard"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 text-accent" aria-hidden="true" />
            <span className="text-accent">copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            <span>copy</span>
          </>
        )}
      </button>
      <pre ref={preRef} className={className} {...props}>
        {children}
      </pre>
    </div>
  );
}
