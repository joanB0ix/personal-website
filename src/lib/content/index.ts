import path from "node:path";
import { cache } from "react";
import { FileSystemContentSource } from "@/lib/content/source";
import {
  ContentRepository,
  collectUniqueTags,
  findAdjacentPosts,
  resolveProjectPrimaryLink,
} from "@/lib/content/repository";

const CONTENT_ROOT = path.join(process.cwd(), "content");

const defaultRepository = new ContentRepository(
  new FileSystemContentSource(CONTENT_ROOT),
  { includeDrafts: process.env.NODE_ENV !== "production" }
);

export const getPostBySlug = cache((slug: string) =>
  defaultRepository.getPostBySlug(slug)
);
export const getAllPosts = cache(() => defaultRepository.getAllPosts());
export const getAllTags = cache(() => collectUniqueTags(getAllPosts()));
export const getAdjacentPosts = cache((slug: string) =>
  findAdjacentPosts(getAllPosts(), slug)
);
export const isPostVisible = (post: { draft: boolean }) =>
  defaultRepository.isPostVisible(post);

export const getProjectBySlug = cache((slug: string) =>
  defaultRepository.getProjectBySlug(slug)
);
export const getAllProjects = cache(() => defaultRepository.getAllProjects());
export const getFeaturedProjects = cache(() =>
  getAllProjects().filter((project) => project.featured)
);
export const getCaseStudyProjects = cache(() =>
  getAllProjects().filter((project) => project.hasCaseStudy)
);

export {
  ContentRepository,
  collectUniqueTags,
  findAdjacentPosts,
  resolveProjectPrimaryLink,
};
export type * from "@/lib/content/types";
