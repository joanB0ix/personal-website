import path from "node:path";
import { cache } from "react";
import { FileSystemContentSource } from "@/lib/content/source";
import {
  ContentRepository,
  resolveProjectPrimaryLink,
} from "@/lib/content/repository";
import { formatDisplayDate } from "@/lib/format";

const CONTENT_ROOT = path.join(process.cwd(), "content");

const defaultRepository = new ContentRepository(
  new FileSystemContentSource(CONTENT_ROOT),
  { includeDrafts: process.env.NODE_ENV !== "production" }
);

export const getPostBySlug = cache((slug: string) =>
  defaultRepository.getPostBySlug(slug)
);
export const getAllPosts = cache(() => defaultRepository.getAllPosts());
export const getAllTags = cache(() => defaultRepository.getAllTags());
export const getAdjacentPosts = cache((slug: string) =>
  defaultRepository.getAdjacentPosts(slug)
);
export const isPostVisible = (post: { draft: boolean }) =>
  defaultRepository.isPostVisible(post);

export const getProjectBySlug = cache((slug: string) =>
  defaultRepository.getProjectBySlug(slug)
);
export const getAllProjects = cache(() => defaultRepository.getAllProjects());
export const getFeaturedProjects = cache(() =>
  defaultRepository.getFeaturedProjects()
);
export const getCaseStudyProjects = cache(() =>
  defaultRepository.getCaseStudyProjects()
);

export { ContentRepository, resolveProjectPrimaryLink, formatDisplayDate };
export * from "@/lib/content/types";
export * from "@/lib/content/source";
