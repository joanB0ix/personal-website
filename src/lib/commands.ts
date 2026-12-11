export type PaletteGroupName = "Pages" | "Writing" | "Projects" | "Actions";

export type PaletteIconKey =
  | "home"
  | "theme-toggle"
  | "system-theme"
  | "copy"
  | "link"
  | "rss"
  | "post"
  | "project"
  | "arrow";

export type PaletteActionType =
  | "toggle-theme"
  | "system-theme"
  | "copy-email"
  | "copy-url";

export interface PaletteItem {
  id: string;
  label: string;
  subtitle?: string;
  group: PaletteGroupName;
  icon: PaletteIconKey;
  searchText: string;
  href?: string;
  external?: boolean;
  actionType?: PaletteActionType;
}

export interface PalettePostInput {
  slug: string;
  title: string;
  date: string;
}

export interface PaletteProjectInput {
  slug: string;
  title: string;
  year: string;
  href: string;
  external: boolean;
}

export interface PaletteGroup {
  name: PaletteGroupName;
  entries: Array<{ item: PaletteItem; flatIndex: number }>;
}

export interface PaletteExecutionContext {
  email: string;
  getCurrentUrl: () => string;
  copyText: (text: string) => Promise<boolean>;
  toggleTheme: () => "light" | "dark";
  setSystemTheme: () => void;
  navigateInternal: (href: string) => void;
  openExternal: (href: string) => void;
}

export interface PaletteExecutionResult {
  feedback?: string;
  close: "none" | "immediate" | "delayed";
  delayMs?: number;
}

function createPaletteItem(
  spec: Omit<PaletteItem, "searchText"> & { keywords?: string }
): PaletteItem {
  const { keywords, ...rest } = spec;
  const searchText = `${rest.label} ${rest.subtitle ?? ""} ${rest.group} ${keywords ?? ""}`.toLowerCase();
  return { ...rest, searchText };
}

export function buildPaletteItems(params: {
  email: string;
  posts: readonly PalettePostInput[];
  projects: readonly PaletteProjectInput[];
}): PaletteItem[] {
  const basePages: PaletteItem[] = [
    createPaletteItem({
      id: "nav-home",
      label: "Home",
      subtitle: "~/",
      group: "Pages",
      icon: "home",
      href: "/",
    }),
    createPaletteItem({
      id: "nav-now",
      label: "Now",
      subtitle: "~/#now",
      group: "Pages",
      icon: "arrow",
      href: "/#now",
      keywords: "status current building",
    }),
    createPaletteItem({
      id: "nav-experience",
      label: "Experience",
      subtitle: "~/#experience",
      group: "Pages",
      icon: "arrow",
      href: "/#experience",
      keywords: "work career amazon resume",
    }),
    createPaletteItem({
      id: "nav-projects",
      label: "Projects",
      subtitle: "~/projects",
      group: "Pages",
      icon: "arrow",
      href: "/projects",
    }),
    createPaletteItem({
      id: "nav-blog",
      label: "Blog",
      subtitle: "~/blog",
      group: "Pages",
      icon: "arrow",
      href: "/blog",
      keywords: "writing articles notes",
    }),
  ];

  const blogItems: PaletteItem[] = params.posts.map((post) =>
    createPaletteItem({
      id: `post-${post.slug}`,
      label: post.title,
      subtitle: post.date,
      group: "Writing",
      icon: "post",
      href: `/blog/${post.slug}`,
      keywords: `blog post article ${post.slug}`,
    })
  );

  const projectItems: PaletteItem[] = params.projects.map((project) =>
    createPaletteItem({
      id: `project-${project.slug}`,
      label: project.title,
      subtitle: project.year,
      group: "Projects",
      icon: "project",
      href: project.href,
      external: project.external,
      keywords: `project portfolio ${project.slug}`,
    })
  );

  const actionItems: PaletteItem[] = [
    createPaletteItem({
      id: "action-toggle-theme",
      label: "Toggle light / dark theme",
      subtitle: "Switch color scheme",
      group: "Actions",
      icon: "theme-toggle",
      keywords: "theme dark light mode appearance",
      actionType: "toggle-theme",
    }),
    createPaletteItem({
      id: "action-system-theme",
      label: "Use system theme",
      subtitle: "Follow OS preference",
      group: "Actions",
      icon: "system-theme",
      keywords: "theme system os auto",
      actionType: "system-theme",
    }),
    createPaletteItem({
      id: "action-copy-email",
      label: "Copy email address",
      subtitle: params.email,
      group: "Actions",
      icon: "copy",
      keywords: "email contact mail copy",
      actionType: "copy-email",
    }),
    createPaletteItem({
      id: "action-copy-url",
      label: "Copy current page URL",
      subtitle: "Share link",
      group: "Actions",
      icon: "link",
      keywords: "share link url copy",
      actionType: "copy-url",
    }),
    createPaletteItem({
      id: "action-rss",
      label: "Open RSS feed",
      subtitle: "/rss.xml",
      group: "Actions",
      icon: "rss",
      href: "/rss.xml",
      external: true,
      keywords: "rss feed subscribe xml",
    }),
  ];

  return [...basePages, ...blogItems, ...projectItems, ...actionItems];
}

export function filterPaletteItems(
  items: readonly PaletteItem[],
  query: string
): PaletteItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...items];
  return items.filter((item) => item.searchText.includes(normalized));
}

export function groupPaletteItems(
  items: readonly PaletteItem[]
): PaletteGroup[] {
  const groups: PaletteGroup[] = [];
  const lookup = new Map<PaletteGroupName, PaletteGroup["entries"]>();

  items.forEach((item, flatIndex) => {
    let entries = lookup.get(item.group);
    if (!entries) {
      entries = [];
      lookup.set(item.group, entries);
      groups.push({ name: item.group, entries });
    }
    entries.push({ item, flatIndex });
  });

  return groups;
}

export async function executePaletteItem(
  item: PaletteItem,
  ctx: PaletteExecutionContext
): Promise<PaletteExecutionResult> {
  switch (item.actionType) {
    case "toggle-theme": {
      const next = ctx.toggleTheme();
      return {
        feedback: `Switched to ${next} mode`,
        close: "delayed",
        delayMs: 320,
      };
    }
    case "system-theme": {
      ctx.setSystemTheme();
      return {
        feedback: "Following system color scheme",
        close: "delayed",
        delayMs: 320,
      };
    }
    case "copy-email": {
      const ok = await ctx.copyText(ctx.email);
      return ok
        ? { feedback: `Copied ${ctx.email}`, close: "delayed", delayMs: 480 }
        : { feedback: ctx.email, close: "none" };
    }
    case "copy-url": {
      const ok = await ctx.copyText(ctx.getCurrentUrl());
      return ok
        ? { feedback: "Copied page URL", close: "delayed", delayMs: 480 }
        : { feedback: "Unable to access clipboard", close: "none" };
    }
    default:
      break;
  }

  if (item.href) {
    if (item.external) {
      ctx.openExternal(item.href);
    } else {
      ctx.navigateInternal(item.href);
    }
    return { close: "immediate" };
  }

  return { close: "none" };
}
