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
import { siteConfig } from "@/data/site";
import { copyTextToClipboard } from "@/lib/clipboard";
import {
  buildPaletteItems,
  filterPaletteItems,
  groupPaletteItems,
  type PaletteItem,
  type PalettePostInput,
  type PaletteProjectInput,
} from "@/lib/commands";
import { cn } from "@/lib/format";
import { setExplicitColorScheme, toggleColorScheme } from "@/lib/theme";
import { useDialogLightDismiss } from "@/hooks/use-dialog-light-dismiss";

export interface CommandPaletteProps {
  posts: readonly PalettePostInput[];
  projects: readonly PaletteProjectInput[];
}

function CommandIcon({ item }: { item: PaletteItem }) {
  if (item.id === "nav-home") {
    return <Home className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.id === "action-toggle-theme") {
    return (
      <>
        <Sun className="theme-icon-to-light h-3.5 w-3.5" aria-hidden="true" />
        <Moon className="theme-icon-to-dark h-3.5 w-3.5" aria-hidden="true" />
      </>
    );
  }
  if (item.id === "action-system-theme") {
    return <Monitor className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.id === "action-copy-email") {
    return <Copy className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.id === "action-copy-url") {
    return <Link2 className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.id === "action-rss") {
    return <Rss className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.group === "Writing") {
    return <FileText className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  if (item.group === "Projects") {
    return <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />;
  }
  return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
}

export function CommandPalette({ posts, projects }: CommandPaletteProps) {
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
    const onCustomOpen = () => openDialog();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [closeDialog, openDialog]);

  const items = useMemo(
    () => buildPaletteItems({ email: siteConfig.email, posts, projects }),
    [posts, projects]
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
    if (item.actionType === "toggle-theme") {
      const next = toggleColorScheme();
      setFeedback(`Switched to ${next} mode`);
      scheduleClose(dialog, 320);
      return;
    }

    if (item.actionType === "system-theme") {
      setExplicitColorScheme("light dark");
      setFeedback("Following system color scheme");
      scheduleClose(dialog, 320);
      return;
    }

    if (item.actionType === "copy-email") {
      const ok = await copyTextToClipboard(siteConfig.email);
      setFeedback(ok ? `Copied ${siteConfig.email}` : siteConfig.email);
      if (ok) scheduleClose(dialog, 480);
      return;
    }

    if (item.actionType === "copy-url") {
      const ok = await copyTextToClipboard(window.location.href);
      setFeedback(ok ? "Copied page URL" : "Unable to access clipboard");
      if (ok) scheduleClose(dialog, 480);
      return;
    }

    if (item.href) {
      if (dialog?.open) dialog.close();
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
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
                            <CommandIcon item={item} />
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
