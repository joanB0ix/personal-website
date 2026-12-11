"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Link2,
  Monitor,
  Moon,
  Rss,
  Search,
  Sun,
  X,
} from "lucide-react";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  buildPaletteItems,
  executePaletteItem,
  filterPaletteItems,
  groupPaletteItems,
  type PaletteIconKey,
  type PaletteItem,
  type PalettePostInput,
  type PaletteProjectInput,
} from "@/lib/commands";
import { cn } from "@/lib/format";
import { subscribeOpenCommandPalette } from "@/lib/palette-events";
import { setExplicitColorScheme, toggleColorScheme } from "@/lib/theme";
import { useDialogLightDismiss } from "@/hooks/use-dialog-light-dismiss";

export interface CommandPaletteProps {
  email: string;
  posts: readonly PalettePostInput[];
  projects: readonly PaletteProjectInput[];
}

const COMMAND_ICONS: Record<PaletteIconKey, () => React.ReactNode> = {
  home: () => <Home className="h-3.5 w-3.5" aria-hidden="true" />,
  "theme-toggle": () => (
    <>
      <Sun className="theme-icon-to-light h-3.5 w-3.5" aria-hidden="true" />
      <Moon className="theme-icon-to-dark h-3.5 w-3.5" aria-hidden="true" />
    </>
  ),
  "system-theme": () => (
    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
  ),
  copy: () => <Copy className="h-3.5 w-3.5" aria-hidden="true" />,
  link: () => <Link2 className="h-3.5 w-3.5" aria-hidden="true" />,
  rss: () => <Rss className="h-3.5 w-3.5" aria-hidden="true" />,
  post: () => <FileText className="h-3.5 w-3.5" aria-hidden="true" />,
  project: () => <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />,
  arrow: () => <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />,
};

export function CommandPalette({
  email,
  posts,
  projects,
}: CommandPaletteProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  useDialogLightDismiss(dialogRef);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setQuery("");
    setActiveIndex(0);
    setFeedback(null);
    dialog.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const closeDialog = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) {
          closeDialog();
        } else {
          openDialog();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const unsubscribePalette = subscribeOpenCommandPalette(openDialog);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unsubscribePalette();
    };
  }, [closeDialog, openDialog]);

  const items = useMemo(
    () => buildPaletteItems({ email, posts, projects }),
    [email, posts, projects]
  );

  const filtered = useMemo(
    () => filterPaletteItems(items, query),
    [items, query]
  );

  const grouped = useMemo(() => groupPaletteItems(filtered), [filtered]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const scheduleClose = (dialog: HTMLDialogElement | null, delayMs: number) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      if (dialog?.open) dialog.close();
    }, delayMs);
  };

  const handleSelectItem = async (
    item: PaletteItem,
    dialog: HTMLDialogElement | null
  ) => {
    const result = await executePaletteItem(item, {
      email,
      getCurrentUrl: () => window.location.href,
      copyText: copyTextToClipboard,
      toggleTheme: toggleColorScheme,
      setSystemTheme: () => setExplicitColorScheme("light dark"),
      navigateInternal: (href) => router.push(href),
      openExternal: (href) => window.open(href, "_blank", "noopener,noreferrer"),
    });

    if (result.feedback) {
      setFeedback(result.feedback);
    }

    if (result.close === "immediate") {
      if (dialog?.open) dialog.close();
    } else if (result.close === "delayed") {
      scheduleClose(dialog, result.delayMs ?? 320);
    }
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[safeActiveIndex]) {
      event.preventDefault();
      void handleSelectItem(
        filtered[safeActiveIndex],
        event.currentTarget.closest("dialog")
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      className="command-dialog"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <h1 id="command-palette-title" className="sr-only">
        Command palette
      </h1>

      <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
        <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Jump to a page, post, project, or action..."
          aria-label="Search commands"
          className="w-full bg-transparent font-mono text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
          autoFocus
        />
        <button
          type="button"
          onClick={closeDialog}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-border text-fg-subtle transition-colors hover:border-border-strong hover:text-fg"
          aria-label="Close command palette"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {feedback ? (
        <div
          role="status"
          className="flex items-center gap-2 border-b border-border bg-accent-soft/50 px-4 py-2 font-mono text-xs text-accent"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="overflow-y-auto px-2 py-2">
        {grouped.length === 0 ? (
          <p className="px-3 py-8 text-center font-mono text-xs text-fg-subtle">
            No matching commands for &ldquo;{query}&rdquo;
          </p>
        ) : (
          grouped.map((group) => (
            <div key={group.name} className="mb-2 last:mb-0">
              <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-subtle">
                {group.name}
              </div>
              <ul role="listbox" aria-label={group.name}>
                {group.entries.map(({ item, flatIndex }) => {
                  const isSelected = flatIndex === safeActiveIndex;
                  return (
                    <li
                      key={item.id}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={(event) =>
                          void handleSelectItem(
                            item,
                            event.currentTarget.closest("dialog")
                          )
                        }
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors",
                          isSelected
                            ? "bg-bg-subtle text-fg"
                            : "text-fg-muted hover:bg-bg-subtle/60 hover:text-fg"
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={
                              isSelected ? "text-accent" : "text-fg-subtle"
                            }
                          >
                            {COMMAND_ICONS[item.icon]()}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.subtitle ? (
                          <span className="shrink-0 font-mono text-[11px] text-fg-subtle">
                            {item.subtitle}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border bg-bg-subtle/50 px-4 py-2 font-mono text-[11px] text-fg-subtle">
        <div className="flex items-center gap-3">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
        <span>~/cmd</span>
      </div>
    </dialog>
  );
}
