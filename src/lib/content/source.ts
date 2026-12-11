import fs from "node:fs";
import path from "node:path";
import type { ContentCollection, ContentSource } from "@/lib/content/types";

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
