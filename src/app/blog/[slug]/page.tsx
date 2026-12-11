import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
  isPostVisible,
} from "@/lib/content";
import { buildAbsoluteUrl, formatDisplayDate } from "@/lib/format";
import { buildStaticSlugParams, isPlaceholderSlug } from "@/lib/routes";
import { ReadingSpine } from "@/components/layout/reading-spine";
import { SplitShell } from "@/components/layout/split-shell";
import { MdxContent } from "@/components/mdx/mdx-content";
import { ShareBar } from "@/components/share-bar";
import { SiteFooter } from "@/components/site-footer";
import { TagBadge } from "@/components/ui/tag-badge";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return buildStaticSlugParams(getAllPosts().map((post) => post.slug));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isPlaceholderSlug(slug)) return {};

  const post = getPostBySlug(slug);
  if (!post || !isPostVisible(post)) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [siteConfig.name],
      tags: post.tags,
      url: buildAbsoluteUrl(siteConfig.url, `/blog/${post.slug}`),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  if (isPlaceholderSlug(slug)) {
    notFound();
  }

  const post = getPostBySlug(slug);
  if (!post || !isPostVisible(post)) {
    notFound();
  }

  const { prev, next } = getAdjacentPosts(post.slug);
  const canonicalUrl = buildAbsoluteUrl(siteConfig.url, `/blog/${post.slug}`);
  const formattedDate = formatDisplayDate(post.date);

  return (
    <SplitShell
      spine={
        <ReadingSpine
          shortHandle={siteConfig.shortHandle}
          backHref="/blog"
          backLabel="back to writing"
          metaRows={[
            { label: "published", value: formattedDate },
            { label: "reading time", value: `${post.readingTimeMinutes} min` },
            { label: "length", value: `${post.wordCount} words` },
          ]}
          badges={post.tags.map((tag) => `#${tag}`)}
          headings={post.headings}
        />
      }
      footer={<SiteFooter />}
    >
      <article className="min-w-0">
        <header className="border-b border-border pb-8">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle lg:hidden">
            <time dateTime={post.date}>{formattedDate}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTimeMinutes} min read</span>
            <span aria-hidden="true">·</span>
            <span>{post.wordCount} words</span>
          </div>

          <h1 className="font-serif text-4xl font-medium tracking-tight text-fg sm:text-[2.65rem] sm:leading-[1.12]">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {post.summary}
          </p>

          {post.tags.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2 lg:hidden">
              {post.tags.map((tag) => (
                <TagBadge key={tag}>#{tag}</TagBadge>
              ))}
            </div>
          ) : null}
        </header>

        <div className="py-10">
          <MdxContent source={post.content} />
        </div>

        <ShareBar title={post.title} url={canonicalUrl} />

        {prev || next ? (
          <nav
            aria-label="Adjacent posts"
            className="mt-8 grid gap-4 sm:grid-cols-2"
          >
            <div>
              {prev ? (
                <Link
                  href={`/blog/${prev.slug}`}
                  className="group block rounded-md border border-border p-4 transition-colors hover:border-border-strong hover:bg-bg-subtle/50"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-fg-subtle">
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                    <span>older</span>
                  </span>
                  <div className="mt-1 font-serif text-lg text-fg transition-colors group-hover:text-accent">
                    {prev.title}
                  </div>
                </Link>
              ) : null}
            </div>

            <div>
              {next ? (
                <Link
                  href={`/blog/${next.slug}`}
                  className="group block rounded-md border border-border p-4 text-right transition-colors hover:border-border-strong hover:bg-bg-subtle/50"
                >
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-fg-subtle">
                    <span>newer</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <div className="mt-1 font-serif text-lg text-fg transition-colors group-hover:text-accent">
                    {next.title}
                  </div>
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}
      </article>
    </SplitShell>
  );
}
