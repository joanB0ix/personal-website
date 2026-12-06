import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  formatDisplayDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from "@/lib/content";
import { MdxContent } from "@/components/mdx/mdx-content";
import { ShareBar } from "@/components/share-bar";
import { TableOfContents } from "@/components/table-of-contents";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "__placeholder__") return {};
  const post = getPostBySlug(slug);
  if (!post || (post.draft && process.env.NODE_ENV === "production")) {
    return {};
  }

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
      url: `${siteConfig.url}/blog/${post.slug}`,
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
  if (slug === "__placeholder__") {
    notFound();
  }
  const post = getPostBySlug(slug);

  if (!post || (post.draft && process.env.NODE_ENV === "production")) {
    notFound();
  }

  const { prev, next } = getAdjacentPosts(post.slug);
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;

  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 pb-8 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-3xl xl:mx-0 xl:grid xl:max-w-none xl:grid-cols-[minmax(0,46rem)_210px] xl:justify-center xl:gap-12">
        <article className="min-w-0">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-subtle transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>back to writing</span>
          </Link>

          <header className="mt-6 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
              <time dateTime={post.date}>{formatDisplayDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTimeMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{post.wordCount} words</span>
            </div>

            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-fg sm:text-[2.65rem] sm:leading-[1.12]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {post.summary}
            </p>

            {post.tags.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border bg-bg-subtle px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
                  >
                    #{tag}
                  </span>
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

        <TableOfContents headings={post.headings} />
      </div>
    </div>
  );
}
