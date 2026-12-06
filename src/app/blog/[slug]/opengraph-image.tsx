import { formatDisplayDate, getAllPosts, getPostBySlug } from "@/lib/content";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = "Blog post preview";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return posts.map((post) => ({ slug: post.slug }));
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
      subtitle: "Engineering notes and essays.",
    });
  }

  return renderOgCard({
    kicker: "~/blog",
    title: post.title,
    subtitle: post.summary,
    meta: `${formatDisplayDate(post.date)} · ${post.readingTimeMinutes} min read`,
  });
}
