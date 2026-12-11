import type { BlogPostMeta } from "@/lib/content/types";

export type FilterableBlogPost = Pick<BlogPostMeta, "title" | "summary" | "tags">;

export interface IndexedBlogPost<T extends FilterableBlogPost> {
  post: T;
  searchText: string;
}

export function indexBlogPosts<T extends FilterableBlogPost>(
  posts: readonly T[]
): IndexedBlogPost<T>[] {
  return posts.map((post) => ({
    post,
    searchText: `${post.title} ${post.summary} ${post.tags.join(" ")}`.toLowerCase(),
  }));
}

export function filterIndexedBlogPosts<T extends FilterableBlogPost>(
  indexed: readonly IndexedBlogPost<T>[],
  query: string,
  selectedTag: string | null
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  const matches: T[] = [];

  for (const entry of indexed) {
    if (selectedTag && !entry.post.tags.includes(selectedTag)) continue;
    if (normalizedQuery && !entry.searchText.includes(normalizedQuery)) continue;
    matches.push(entry.post);
  }

  return matches;
}
