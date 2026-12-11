import Link from "next/link";
import type { BlogPostMeta } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { SectionHeader } from "@/components/section-header";
import { EmptyState } from "@/components/ui/empty-state";
import { TagBadge } from "@/components/ui/tag-badge";

interface RecentWritingProps {
  posts: readonly BlogPostMeta[];
}

export function RecentWriting({ posts }: RecentWritingProps) {
  return (
    <section
      id="writing"
      aria-label="Recent Writing"
      className="scroll-mt-20 py-12"
    >
      <SectionHeader
        index="03"
        label="recent writing"
        actionHref="/blog"
        actionLabel="all posts"
      />

      {posts.length === 0 ? (
        <EmptyState label="no posts yet">
          No articles published yet. You can subscribe via{" "}
          <Link
            href="/rss.xml"
            className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            RSS
          </Link>{" "}
          to see new posts when they go live.
        </EmptyState>
      ) : (
        <ul className="divide-y divide-border border-b border-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid gap-1.5 py-5 first:pt-0 sm:grid-cols-[120px_1fr] sm:gap-6"
              >
                <div className="font-mono text-xs text-fg-subtle sm:pt-1">
                  <time dateTime={post.date}>
                    {formatDisplayDate(post.date)}
                  </time>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-fg transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {post.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-fg-subtle">
                    <span>{post.readingTimeMinutes} min read</span>
                    {post.tags.map((tag) => (
                      <TagBadge key={tag} variant="plain">
                        #{tag}
                      </TagBadge>
                    ))}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
