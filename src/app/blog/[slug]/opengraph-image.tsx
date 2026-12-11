import { getAllPosts, getPostBySlug } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { buildStaticSlugParams } from "@/lib/routes";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Blog post preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  return buildStaticSlugParams(getAllPosts().map((post) => post.slug));
}

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return renderOgCard({
      kicker: "~/blog",
      title: "Article not found",
      subtitle: "Essays, personal reflections, and engineering notes.",
    });
  }

  return renderOgCard({
    kicker: "~/blog",
    title: post.title,
    subtitle: post.summary,
    meta: `${formatDisplayDate(post.date)} · ${post.readingTimeMinutes} min read`,
  });
}
