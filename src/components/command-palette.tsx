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
import { setExplicitColorScheme, toggleColorScheme } from "@/lib/theme";

export type PaletteActionType =
  | "toggle-theme"
  | "system-theme"
  | "copy-email"
  | "copy-url";

export interface PaletteItem {
  id: string;
  label: string;
  subtitle?: string;
  group: "Pages" | "Writing" | "Projects" | "Actions";
  href?: string;
  external?: boolean;
  keywords?: string;
  actionType?: PaletteActionType;
}

interface CommandPaletteProps {
  posts: { slug: string; title: string; date: string }[];
  projects: { slug: string; title: string; year: string; href: string; external: boolean }[];
}

export function CommandPalette({ posts, projects }: CommandPaletteProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const openDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery("");
    setActiveIndex(0);
    setFeedback(null);
    dialog.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  // Global ⌘K / Ctrl+K shortcut & header trigger listener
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

  // Mandatory Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const items = useMemo<PaletteItem[]>(() => {
    const basePages: PaletteItem[] = [
      { id: "nav-home", label: "Home", subtitle: "~/", group: "Pages", href: "/" },
      {
        id: "nav-projects",
        label: "Projects",
        subtitle: "~/projects",
        group: "Pages",
        href: "/projects",
      },
      {
        id: "nav-blog",
        label: "Blog",
        subtitle: "~/blog",
        group: "Pages",
        href: "/blog",
      },
      {
        id: "nav-contact",
        label: "Contact",
        subtitle: "~/#contact",
        group: "Pages",
        href: "/#contact",
      },
    ];

    const blogItems: PaletteItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      label: post.title,
      subtitle: post.date,
      group: "Writing",
      href: `/blog/${post.slug}`,
      keywords: `blog post article ${post.slug}`,
    }));

    const projectItems: PaletteItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      subtitle: project.year,
      group: "Projects",
      href: project.href,
      external: project.external,
      keywords: `project portfolio ${project.slug}`,
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "action-toggle-theme",
        label: "Toggle light / dark theme",
        subtitle: "Switch color scheme",
        group: "Actions",
        keywords: "theme dark light mode appearance",
        actionType: "toggle-theme",
      },
      {
        id: "action-system-theme",
        label: "Use system theme",
        subtitle: "Follow OS preference",
        group: "Actions",
        keywords: "theme system os auto",
        actionType: "system-theme",
      },
      {
        id: "action-copy-email",
        label: "Copy email address",
        subtitle: siteConfig.email,
        group: "Actions",
        keywords: "email contact mail copy",
        actionType: "copy-email",
      },
      {
        id: "action-copy-url",
        label: "Copy current page URL",
        subtitle: "Share link",
        group: "Actions",
        keywords: "share link url copy",
        actionType: "copy-url",
      },
      {
        id: "action-rss",
        label: "Open RSS feed",
        subtitle: "/rss.xml",
        group: "Actions",
        href: "/rss.xml",
        external: true,
        keywords: "rss feed subscribe xml",
      },
    ];

    return [...basePages, ...blogItems, ...projectItems, ...actionItems];
  }, [posts, projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = `${item.label} ${item.subtitle ?? ""} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleSelectItem = async (
    item: PaletteItem,
    dialog: HTMLDialogElement | null
  ) => {
    const close = () => {
      if (dialog?.open) dialog.close();
    };
    if (item.actionType === "toggle-theme") {
      const next = toggleColorScheme();
      setFeedback(`Switched to ${next} mode`);
      setTimeout(close, 320);
      return;
    }
    if (item.actionType === "system-theme") {
      setExplicitColorScheme("light dark");
      setFeedback("Following system color scheme");
      setTimeout(close, 320);
      return;
    }
    if (item.actionType === "copy-email") {
      try {
        await navigator.clipboard.writeText(siteConfig.email);
        setFeedback(`Copied ${siteConfig.email}`);
        setTimeout(close, 480);
      } catch {
        setFeedback(siteConfig.email);
      }
      return;
    }
    if (item.actionType === "copy-url") {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setFeedback("Copied page URL");
        setTimeout(close, 480);
      } catch {
        setFeedback("Unable to access clipboard");
      }
      return;
    }
    if (item.href) {
      close();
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
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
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

  // Group filtered items preserving order while tracking flat index
  const grouped = useMemo(() => {
    const groups: { name: PaletteItem["group"]; entries: { item: PaletteItem; flatIndex: number }[] }[] = [];
    const map = new Map<PaletteItem["group"], { item: PaletteItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      let bucket = map.get(item.group);
      if (!bucket) {
        bucket = [];
        map.set(item.group, bucket);
        groups.push({ name: item.group, entries: bucket });
      }
      bucket.push({ item, flatIndex });
    });
    return groups;
  }, [filtered]);

  const renderIcon = (item: PaletteItem) => {
    if (item.id === "nav-home") return <Home className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.id === "action-toggle-theme")
      return (
        <>
          <Sun className="theme-icon-to-light h-3.5 w-3.5" aria-hidden="true" />
          <Moon className="theme-icon-to-dark h-3.5 w-3.5" aria-hidden="true" />
        </>
      );
    if (item.id === "action-system-theme")
      return <Monitor className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.id === "action-copy-email")
      return <Copy className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.id === "action-copy-url")
      return <Link2 className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.id === "action-rss")
      return <Rss className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.group === "Writing")
      return <FileText className="h-3.5 w-3.5" aria-hidden="true" />;
    if (item.group === "Projects")
      return <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />;
    return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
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
                    <li key={item.id} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={(event) =>
                          void handleSelectItem(
                            item,
                            event.currentTarget.closest("dialog")
                          )
                        }
                        className={`flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm transition-colors ${
                          isSelected
                            ? "bg-bg-subtle text-fg"
                            : "text-fg-muted hover:bg-bg-subtle/60 hover:text-fg"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={isSelected ? "text-accent" : "text-fg-subtle"}
                          >
                            {renderIcon(item)}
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
