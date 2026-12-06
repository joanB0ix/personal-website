import fs from "node:fs";
import path from "node:path";

export type ContentCollection = "blog" | "projects";

export interface ContentSource {
  listSlugs(collection: ContentCollection): string[];
  readRaw(collection: ContentCollection, slug: string): string | null;
}

export class FileSystemContentSource implements ContentSource {
  constructor(private readonly rootDir: string) {}

  private collectionDir(collection: ContentCollection): string {
    return path.join(this.rootDir, collection);
  }

  listSlugs(collection: ContentCollection): string[] {
    const dir = this.collectionDir(collection);
    if (!fs.existsSync(dir)) return [];

    return fs
      .readdirSync(dir)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => file.replace(/\.mdx$/, ""));
  }

  readRaw(collection: ContentCollection, slug: string): string | null {
    const filePath = path.join(this.collectionDir(collection), `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;
    return fs.readFileSync(filePath, "utf8");
  }
}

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
