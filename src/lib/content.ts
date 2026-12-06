import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingTimeMinutes: number;
  wordCount: number;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: HeadingItem[];
}

export interface ProjectMeta {
  slug: string;
  title: string;
  year: string;
  summary: string;
  role: string;
  stack: string[];
  github?: string;
  live?: string;
  featured: boolean;
  hasCaseStudy: boolean;
  order: number;
}

export interface Project extends ProjectMeta {
  content: string;
  headings: HeadingItem[];
  readingTimeMinutes: number;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

function computeReadingStats(markdown: string): {
  wordCount: number;
  readingTimeMinutes: number;
} {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`[\]()>-]/g, " ")
    .trim();
  const wordCount = cleaned ? cleaned.split(/\s+/).length : 0;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 220));
  return { wordCount, readingTimeMinutes };
}

function extractHeadings(markdown: string): HeadingItem[] {
  const slugger = new GithubSlugger();
  const headings: HeadingItem[] = [];
  const lines = markdown.split("\n");
  let inCodeFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const rawText = match[2]
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_~]/g, "")
      .trim();

    if (!rawText) continue;
    headings.push({
      id: slugger.slug(rawText),
      text: rawText,
      level,
    });
  }

  return headings;
}

function listMdxSlugs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export const getPostBySlug = cache((slug: string): BlogPost | null => {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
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
});

export const getAllPosts = cache((): BlogPostMeta[] => {
  const slugs = listMdxSlugs(BLOG_DIR);
  const posts: BlogPostMeta[] = [];

  for (const slug of slugs) {
    const post = getPostBySlug(slug);
    if (!post) continue;
    if (post.draft && process.env.NODE_ENV === "production") continue;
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

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
});

export function getAdjacentPosts(slug: string): {
  prev: BlogPostMeta | null;
  next: BlogPostMeta | null;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    // posts are sorted newest -> oldest, so "prev" is older (index + 1), "next" is newer (index - 1)
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export const getProjectBySlug = cache((slug: string): Project | null => {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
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
});

export const getAllProjects = cache((): ProjectMeta[] => {
  const slugs = listMdxSlugs(PROJECTS_DIR);
  const projects: ProjectMeta[] = [];

  for (const slug of slugs) {
    const project = getProjectBySlug(slug);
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
});

export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getCaseStudyProjects(): ProjectMeta[] {
  return getAllProjects().filter((project) => project.hasCaseStudy);
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(parsed);
}
