import matter from "gray-matter";
import { computeReadingStats, extractHeadings } from "@/lib/markdown";
import type {
  BlogPost,
  BlogPostMeta,
  ContentSource,
  Project,
  ProjectMeta,
  ProjectPrimaryLink,
} from "@/lib/content/types";

export interface ContentRepositoryOptions {
  includeDrafts?: boolean;
}

export function resolveProjectPrimaryLink(
  project: Pick<ProjectMeta, "slug" | "hasCaseStudy" | "live" | "github">
): ProjectPrimaryLink | null {
  if (project.hasCaseStudy) {
    return { href: `/projects/${project.slug}`, external: false };
  }
  const externalUrl = project.live ?? project.github;
  if (externalUrl) {
    return { href: externalUrl, external: true };
  }
  return null;
}

export function collectUniqueTags(
  posts: readonly Pick<BlogPostMeta, "tags">[]
): string[] {
  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}

export function findAdjacentPosts<T extends Pick<BlogPostMeta, "slug">>(
  posts: readonly T[],
  slug: string
): { prev: T | null; next: T | null } {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export class ContentRepository {
  private readonly includeDrafts: boolean;

  constructor(
    private readonly source: ContentSource,
    options?: ContentRepositoryOptions
  ) {
    this.includeDrafts = options?.includeDrafts ?? false;
  }

  private readPostMeta(
    slug: string
  ): { meta: BlogPostMeta; content: string } | null {
    const raw = this.source.readRaw("blog", slug);
    if (raw === null) return null;

    const { data, content } = matter(raw);
    const { wordCount, readingTimeMinutes } = computeReadingStats(content);

    return {
      meta: {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? "2026-01-01"),
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: Boolean(data.draft),
        readingTimeMinutes,
        wordCount,
      },
      content,
    };
  }

  private readProjectRecord(
    slug: string
  ): { meta: ProjectMeta; content: string } | null {
    const raw = this.source.readRaw("projects", slug);
    if (raw === null) return null;

    const { data, content } = matter(raw);

    return {
      meta: {
        slug,
        title: String(data.title ?? slug),
        year: String(data.year ?? "2026"),
        summary: String(data.summary ?? ""),
        role: String(data.role ?? "Creator"),
        stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
        github: data.github ? String(data.github) : undefined,
        live: data.live ? String(data.live) : undefined,
        featured: Boolean(data.featured),
        hasCaseStudy: Boolean(data.hasCaseStudy) && content.trim().length > 0,
        order: typeof data.order === "number" ? data.order : 99,
      },
      content,
    };
  }

  getPostBySlug(slug: string): BlogPost | null {
    const record = this.readPostMeta(slug);
    if (!record) return null;

    return {
      ...record.meta,
      content: record.content,
      headings: extractHeadings(record.content),
    };
  }

  isPostVisible(post: Pick<BlogPostMeta, "draft">): boolean {
    return this.includeDrafts || !post.draft;
  }

  getAllPosts(): BlogPostMeta[] {
    const slugs = this.source.listSlugs("blog");
    const posts: BlogPostMeta[] = [];

    for (const slug of slugs) {
      const record = this.readPostMeta(slug);
      if (!record || !this.isPostVisible(record.meta)) continue;
      posts.push(record.meta);
    }

    return posts.sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : 0
    );
  }

  getAllTags(): string[] {
    return collectUniqueTags(this.getAllPosts());
  }

  getAdjacentPosts(slug: string): {
    prev: BlogPostMeta | null;
    next: BlogPostMeta | null;
  } {
    return findAdjacentPosts(this.getAllPosts(), slug);
  }

  getProjectBySlug(slug: string): Project | null {
    const record = this.readProjectRecord(slug);
    if (!record) return null;

    const { readingTimeMinutes } = computeReadingStats(record.content);

    return {
      ...record.meta,
      content: record.content,
      headings: extractHeadings(record.content),
      readingTimeMinutes,
    };
  }

  getAllProjects(): ProjectMeta[] {
    const slugs = this.source.listSlugs("projects");
    const projects: ProjectMeta[] = [];

    for (const slug of slugs) {
      const record = this.readProjectRecord(slug);
      if (!record) continue;
      projects.push(record.meta);
    }

    return projects.sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.year.localeCompare(a.year);
    });
  }

  getFeaturedProjects(): ProjectMeta[] {
    return this.getAllProjects().filter((project) => project.featured);
  }

  getCaseStudyProjects(): ProjectMeta[] {
    return this.getAllProjects().filter((project) => project.hasCaseStudy);
  }
}
