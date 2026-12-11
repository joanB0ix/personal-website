import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { getAllPosts, getAllTags } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { BlogList } from "@/components/blog-list";
import { IdentitySpine } from "@/components/layout/identity-spine";
import { SplitShell } from "@/components/layout/split-shell";
import { buildIdentitySpineProps } from "@/components/layout/spine-props";
import { SiteFooter } from "@/components/site-footer";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays, personal reflections, software engineering notes, and writing on life outside of tech.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllPosts().map((post) => ({
    ...post,
    formattedDate: formatDisplayDate(post.date),
  }));
  const tags = getAllTags();
  const spineProps = buildIdentitySpineProps({ pathname: "/blog" });

  return (
    <SplitShell spine={<IdentitySpine {...spineProps} />} footer={<SiteFooter />}>
      <PageHeader
        kicker="~/blog"
        title="Writing"
        description="Personal reflections, essays on topics outside of tech, and notes on software engineering."
        action={
          <Link
            href="/rss.xml"
            prefetch={false}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-subtle px-3 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-accent"
          >
            <Rss className="h-3.5 w-3.5" aria-hidden="true" />
            <span>rss feed</span>
          </Link>
        }
      />

      <BlogList posts={posts} tags={tags} />
    </SplitShell>
  );
}
