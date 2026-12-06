import type { HeadingItem } from "@/lib/markdown";

export type { HeadingItem };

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

export interface ProjectPrimaryLink {
  href: string;
  external: boolean;
}
