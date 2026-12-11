import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { getAllPosts, getAllTags } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { BlogList } from "@/components/blog-list";
import { PageHeader } from "@/components/ui/page-header";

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
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-18">
      <PageHeader
        kicker="~/blog"
        title="Writing"
        description="Notes on software engineering, web development, and tools I build."
        action={
          <Link
            href="/rss.xml"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-subtle px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-accent"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            <span>rss feed</span>
          </Link>
        }
      />

      <BlogList posts={posts} tags={tags} />
    </div>
  );
}
