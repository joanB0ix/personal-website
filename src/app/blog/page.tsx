import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { formatDisplayDate, getAllPosts } from "@/lib/content";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes, software architecture essays, and practical web development write-ups.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllPosts().map((post) => ({
    ...post,
    formattedDate: formatDisplayDate(post.date),
  }));

  const tagSet = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  const tags = Array.from(tagSet).sort();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-18">
      <header className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            ~/blog
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-fg">
            Writing
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-fg-muted">
            Shareable notes on software engineering, web architecture, design
            systems, and tools I build along the way.
          </p>
        </div>

        <Link
          href="/rss.xml"
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-border bg-bg-subtle px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-accent sm:self-auto"
        >
          <Rss className="h-3.5 w-3.5" aria-hidden="true" />
          <span>rss feed</span>
        </Link>
      </header>

      <BlogList posts={posts} tags={tags} />
    </div>
  );
}
