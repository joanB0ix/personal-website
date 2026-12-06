"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { BlogPostMeta } from "@/lib/content";

interface BlogListProps {
  posts: (BlogPostMeta & { formattedDate: string })[];
  tags: string[];
}

export function BlogList({ posts, tags }: BlogListProps) {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedTag && !post.tags.includes(selectedTag)) return false;
      if (!q) return true;
      const haystack = `${post.title} ${post.summary} ${post.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [posts, query, selectedTag]);

  if (posts.length === 0) {
    return (
      <div className="rounded-md border border-border bg-bg-subtle/40 px-6 py-10">
        <p className="font-mono text-xs text-accent">
          {"//"} no posts published yet
        </p>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-fg-muted">
          The first articles are currently being drafted. Subscribe via the{" "}
          <Link
            href="/rss.xml"
            className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            RSS feed
          </Link>{" "}
          to get notified as soon as new writing goes live.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-fg-subtle"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter posts by title, summary, or tag..."
            aria-label="Filter blog posts"
            className="w-full rounded-md border border-border bg-bg-subtle/70 py-2 pr-9 pl-9 font-mono text-xs text-fg placeholder:text-fg-subtle transition-colors focus:border-accent focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-fg-subtle hover:text-fg"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {tags.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                selectedTag === null
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border text-fg-subtle hover:border-border-strong hover:text-fg"
              }`}
            >
              all ({posts.length})
            </button>
            {tags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(active ? null : tag)}
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-accent bg-accent-soft text-accent"
                      : "border-border text-fg-subtle hover:border-border-strong hover:text-fg"
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="rounded-md border border-border bg-bg-subtle/40 px-5 py-10 text-center">
          <p className="font-mono text-xs text-fg-subtle">
            No articles match your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedTag(null);
            }}
            className="mt-3 font-mono text-xs text-accent underline underline-offset-4"
          >
            reset filters
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {filteredPosts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block py-6 transition-colors"
              >
                <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
                  <time dateTime={post.date}>{post.formattedDate}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTimeMinutes} min read</span>
                </div>
                <h2 className="font-serif text-2xl font-medium tracking-tight text-fg transition-colors group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">
                  {post.summary}
                </p>
                {post.tags.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-fg-subtle"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
