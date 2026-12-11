import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  ContentRepository,
  collectUniqueTags,
  findAdjacentPosts,
  getAdjacentPosts,
  getAllPosts,
  getAllProjects,
  getAllTags,
  getCaseStudyProjects,
  getFeaturedProjects,
  getPostBySlug,
  getProjectBySlug,
  isPostVisible,
  resolveProjectPrimaryLink,
} from "@/lib/content";
import { FileSystemContentSource } from "@/lib/content/source";
import { InMemoryContentSource } from "../../helpers/in-memory-content-source";

const SAMPLE_POST_OLD = `---
title: "Older Post"
date: "2026-01-10"
summary: "First article"
tags: ["typescript", "aws"]
draft: false
---
## Intro
Hello world.
`;

const SAMPLE_POST_NEW = `---
title: "Newer Post"
date: "2026-11-20"
summary: "Second article"
tags: ["rust", "aws"]
draft: false
---
## Architecture
Details here.
`;

const SAMPLE_POST_DRAFT = `---
title: "Draft Post"
date: "2026-12-01"
summary: "Work in progress"
tags: ["draft"]
draft: true
---
Draft body.
`;

const SAMPLE_PROJECT_CASE = `---
title: "Scribe RS"
year: "2026"
summary: "Cross-platform capture app"
role: "Creator"
stack: ["Rust", "Tauri"]
github: "https://github.com/joanB0ix/scribe"
live: "https://scribe.example.com"
featured: true
hasCaseStudy: true
order: 1
---
## Problem
Details about Scribe RS.
`;

const SAMPLE_PROJECT_LINK = `---
title: "CLI Tool"
year: "2025"
summary: "Fast terminal helper"
role: "Creator"
stack: ["Go"]
github: "https://github.com/joanB0ix/cli"
featured: false
hasCaseStudy: false
order: 2
---
`;

describe("ContentRepository with InMemoryContentSource", () => {
  const source = new InMemoryContentSource({
    blog: {
      "older-post": SAMPLE_POST_OLD,
      "newer-post": SAMPLE_POST_NEW,
      "draft-post": SAMPLE_POST_DRAFT,
      "minimal-post": "---\n---\nJust body",
    },
    projects: {
      "scribe-rs": SAMPLE_PROJECT_CASE,
      "cli-tool": SAMPLE_PROJECT_LINK,
      "empty-case-study": `---\ntitle: "Empty"\nyear: "2024"\nhasCaseStudy: true\n---\n   `,
    },
  });

  it("hides drafts in production mode and sorts posts newest first", () => {
    const repo = new ContentRepository(source, { includeDrafts: false });
    const posts = repo.getAllPosts();

    expect(posts.map((p) => p.slug)).toEqual([
      "newer-post",
      "older-post",
      "minimal-post",
    ]);
    expect(repo.getAllTags()).toEqual(["aws", "rust", "typescript"]);
  });

  it("includes drafts when includeDrafts is true", () => {
    const repo = new ContentRepository(source, { includeDrafts: true });
    expect(repo.getAllPosts().map((p) => p.slug)).toContain("draft-post");
  });

  it("returns adjacent posts and handles missing slugs", () => {
    const repo = new ContentRepository(source, { includeDrafts: false });

    expect(repo.getAdjacentPosts("newer-post")).toEqual({
      prev: expect.objectContaining({ slug: "older-post" }),
      next: null,
    });
    expect(repo.getAdjacentPosts("older-post")).toEqual({
      prev: expect.objectContaining({ slug: "minimal-post" }),
      next: expect.objectContaining({ slug: "newer-post" }),
    });
    expect(repo.getAdjacentPosts("does-not-exist")).toEqual({
      prev: null,
      next: null,
    });
    expect(repo.getPostBySlug("does-not-exist")).toBeNull();
  });

  it("parses projects, enforces non-empty body for case studies, and sorts by order then year", () => {
    const repo = new ContentRepository(source);
    const all = repo.getAllProjects();

    expect(all.map((p) => p.slug)).toEqual([
      "scribe-rs",
      "cli-tool",
      "empty-case-study",
    ]);
    expect(repo.getFeaturedProjects().map((p) => p.slug)).toEqual(["scribe-rs"]);
    expect(repo.getCaseStudyProjects().map((p) => p.slug)).toEqual(["scribe-rs"]);
    expect(repo.getProjectBySlug("missing")).toBeNull();
  });

  it("resolves primary project links cleanly across all states", () => {
    expect(
      resolveProjectPrimaryLink({
        slug: "scribe",
        hasCaseStudy: true,
        live: "https://a.com",
        github: "https://b.com",
      })
    ).toEqual({ href: "/projects/scribe", external: false });

    expect(
      resolveProjectPrimaryLink({
        slug: "demo",
        hasCaseStudy: false,
        live: "https://a.com",
        github: "https://b.com",
      })
    ).toEqual({ href: "https://a.com", external: true });

    expect(
      resolveProjectPrimaryLink({
        slug: "code",
        hasCaseStudy: false,
        github: "https://b.com",
      })
    ).toEqual({ href: "https://b.com", external: true });

    expect(
      resolveProjectPrimaryLink({
        slug: "plain",
        hasCaseStudy: false,
      })
    ).toBeNull();
  });
});

describe("FileSystemContentSource", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    for (const dir of tempDirs) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    tempDirs.length = 0;
  });

  it("lists .mdx files, ignores non-mdx files, and handles missing directories/files", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "site-content-test-"));
    tempDirs.push(tmp);

    const source = new FileSystemContentSource(tmp);
    expect(source.listSlugs("blog")).toEqual([]);
    expect(source.readRaw("blog", "missing")).toBeNull();

    const blogDir = path.join(tmp, "blog");
    fs.mkdirSync(blogDir, { recursive: true });
    fs.writeFileSync(path.join(blogDir, "hello.mdx"), SAMPLE_POST_NEW, "utf8");
    fs.writeFileSync(path.join(blogDir, ".gitkeep"), "", "utf8");

    expect(source.listSlugs("blog")).toEqual(["hello"]);
    expect(source.readRaw("blog", "hello")).toContain("Newer Post");
  });
});

describe("default cached content exports", () => {
  it("delegates cleanly to the repository bound to content/", () => {
    expect(Array.isArray(getAllPosts())).toBe(true);
    expect(Array.isArray(getAllTags())).toBe(true);
    expect(Array.isArray(getAllProjects())).toBe(true);
    expect(Array.isArray(getFeaturedProjects())).toBe(true);
    expect(Array.isArray(getCaseStudyProjects())).toBe(true);
    expect(getPostBySlug("definitely-missing")).toBeNull();
    expect(getProjectBySlug("definitely-missing")).toBeNull();
    expect(getAdjacentPosts("definitely-missing")).toEqual({
      prev: null,
      next: null,
    });
    expect(isPostVisible({ draft: false })).toBe(true);
  });
});

describe("pure content helpers", () => {
  it("collectUniqueTags returns deduplicated sorted tags", () => {
    expect(
      collectUniqueTags([
        { tags: ["rust", "aws"] },
        { tags: ["aws", "nextjs"] },
      ])
    ).toEqual(["aws", "nextjs", "rust"]);
  });

  it("findAdjacentPosts returns prev/next neighbors and nulls at bounds", () => {
    const items = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
    expect(findAdjacentPosts(items, "a")).toEqual({
      prev: { slug: "b" },
      next: null,
    });
    expect(findAdjacentPosts(items, "b")).toEqual({
      prev: { slug: "c" },
      next: { slug: "a" },
    });
    expect(findAdjacentPosts(items, "missing")).toEqual({
      prev: null,
      next: null,
    });
  });
});
