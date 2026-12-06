export type PaletteGroupName = "Pages" | "Writing" | "Projects" | "Actions";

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
  href?: string;
  external?: boolean;
  keywords?: string;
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

export function buildPaletteItems(params: {
  email: string;
  posts: readonly PalettePostInput[];
  projects: readonly PaletteProjectInput[];
}): PaletteItem[] {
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

  const blogItems: PaletteItem[] = params.posts.map((post) => ({
    id: `post-${post.slug}`,
    label: post.title,
    subtitle: post.date,
    group: "Writing",
    href: `/blog/${post.slug}`,
    keywords: `blog post article ${post.slug}`,
  }));

  const projectItems: PaletteItem[] = params.projects.map((project) => ({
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
      subtitle: params.email,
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
}

export function filterPaletteItems(
  items: readonly PaletteItem[],
  query: string
): PaletteItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...items];

  return items.filter((item) => {
    const haystack = `${item.label} ${item.subtitle ?? ""} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
    return haystack.includes(normalized);
  });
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
