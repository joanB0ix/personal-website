"use client";

import { Search } from "lucide-react";
import { requestOpenCommandPalette } from "@/lib/palette-events";
import { cn } from "@/lib/format";

export interface PaletteTriggerProps {
  variant?: "icon" | "pill";
  className?: string;
}

/** Dispatches the global command palette open event in icon (mobile) or pill (desktop) form. */
export function PaletteTrigger({
  variant = "icon",
  className,
}: PaletteTriggerProps) {
  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={requestOpenCommandPalette}
        className={cn(
          "inline-flex h-8 flex-1 items-center justify-between gap-2 rounded-md border border-border bg-bg-subtle/60 px-2.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg",
          className
        )}
        aria-label="Open command palette"
        title="Command palette (⌘K)"
      >
        <span className="inline-flex items-center gap-1.5">
          <Search className="h-3.5 w-3.5 text-fg-subtle" aria-hidden="true" />
          <span>search</span>
        </span>
        <kbd className="font-mono text-[10px] text-fg-subtle">⌘K</kbd>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={requestOpenCommandPalette}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-bg-subtle/60 text-fg-muted transition-colors hover:border-border-strong hover:text-fg",
        className
      )}
      aria-label="Open command palette"
      title="Search"
    >
      <Search className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
