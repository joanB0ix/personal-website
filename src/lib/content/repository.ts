import matter from "gray-matter";
import { computeReadingStats, extractHeadings } from "@/lib/markdown";
import type { ContentSource } from "@/lib/content/source";
import type {
  BlogPost,
  BlogPostMeta,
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

export class ContentRepository {
  private readonly includeDrafts: boolean;

  constructor(
    private readonly source: ContentSource,
    options?: ContentRepositoryOptions
  ) {
    this.includeDrafts = options?.includeDrafts ?? false;
  }

  getPostBySlug(slug: string): BlogPost | null {
    const raw = this.source.readRaw("blog", slug);
    if (raw === null) return null;

    const { data, content } = matter(raw);
    const { wordCount, readingTimeMinutes } = computeReadingStats(content);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-01-01"),
      summary: String(data.summary ?? ""),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      draft: Boolean(data.draft),
      readingTimeMinutes,
      wordCount,
      content,
      headings: extractHeadings(content),
    };
  }

  isPostVisible(post: Pick<BlogPostMeta, "draft">): boolean {
    return this.includeDrafts || !post.draft;
  }

  getAllPosts(): BlogPostMeta[] {
    const slugs = this.source.listSlugs("blog");
    const posts: BlogPostMeta[] = [];

    for (const slug of slugs) {
      const post = this.getPostBySlug(slug);
      if (!post || !this.isPostVisible(post)) continue;

      posts.push({
        slug: post.slug,
        title: post.title,
        date: post.date,
        summary: post.summary,
        tags: post.tags,
        draft: post.draft,
        readingTimeMinutes: post.readingTimeMinutes,
        wordCount: post.wordCount,
      });
    }

    return posts.sort((a, b) =>
      a.date < b.date ? 1 : a.date > b.date ? -1 : 0
    );
  }

  getAllTags(): string[] {
    const tagSet = new Set<string>();
    for (const post of this.getAllPosts()) {
      for (const tag of post.tags) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort();
  }

  getAdjacentPosts(slug: string): {
    prev: BlogPostMeta | null;
    next: BlogPostMeta | null;
  } {
    const posts = this.getAllPosts();
    const index = posts.findIndex((post) => post.slug === slug);
    if (index === -1) return { prev: null, next: null };

    return {
      prev: posts[index + 1] ?? null,
      next: posts[index - 1] ?? null,
    };
  }

  getProjectBySlug(slug: string): Project | null {
    const raw = this.source.readRaw("projects", slug);
    if (raw === null) return null;

    const { data, content } = matter(raw);
    const { readingTimeMinutes } = computeReadingStats(content);

    return {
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
      content,
      headings: extractHeadings(content),
      readingTimeMinutes,
    };
  }

  getAllProjects(): ProjectMeta[] {
    const slugs = this.source.listSlugs("projects");
    const projects: ProjectMeta[] = [];

    for (const slug of slugs) {
      const project = this.getProjectBySlug(slug);
      if (!project) continue;

      projects.push({
        slug: project.slug,
        title: project.title,
        year: project.year,
        summary: project.summary,
        role: project.role,
        stack: project.stack,
        github: project.github,
        live: project.live,
        featured: project.featured,
        hasCaseStudy: project.hasCaseStudy,
        order: project.order,
      });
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
