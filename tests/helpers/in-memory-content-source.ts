import type { ContentCollection, ContentSource } from "@/lib/content/types";

export class InMemoryContentSource implements ContentSource {
  private readonly store: Record<ContentCollection, Map<string, string>>;

  constructor(initial?: {
    blog?: Record<string, string>;
    projects?: Record<string, string>;
  }) {
    this.store = {
      blog: new Map(Object.entries(initial?.blog ?? {})),
      projects: new Map(Object.entries(initial?.projects ?? {})),
    };
  }

  listSlugs(collection: ContentCollection): string[] {
    return Array.from(this.store[collection].keys());
  }

  readRaw(collection: ContentCollection, slug: string): string | null {
    return this.store[collection].get(slug) ?? null;
  }
}
