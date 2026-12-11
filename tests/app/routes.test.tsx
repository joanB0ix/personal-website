import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockNotFound,
  mockGetAllPosts,
  mockGetAllTags,
  mockGetPostBySlug,
  mockGetAdjacentPosts,
  mockIsPostVisible,
  mockGetAllProjects,
  mockGetFeaturedProjects,
  mockGetCaseStudyProjects,
  mockGetProjectBySlug,
} = vi.hoisted(() => ({
  mockNotFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  mockGetAllPosts: vi.fn(),
  mockGetAllTags: vi.fn(),
  mockGetPostBySlug: vi.fn(),
  mockGetAdjacentPosts: vi.fn(),
  mockIsPostVisible: vi.fn(),
  mockGetAllProjects: vi.fn(),
  mockGetFeaturedProjects: vi.fn(),
  mockGetCaseStudyProjects: vi.fn(),
  mockGetProjectBySlug: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  notFound: mockNotFound,
}));

vi.mock("next/og", () => ({
  ImageResponse: class MockImageResponse {
    constructor(
      public element: unknown,
      public options: unknown
    ) {}
  },
}));

vi.mock("@/components/mdx/mdx-content", () => ({
  MdxContent: ({ source }: { source: string }) => (
    <div data-testid="mdx-content">{source}</div>
  ),
}));

vi.mock("@/lib/content", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/content")>();
  return {
    ...actual,
    getAllPosts: mockGetAllPosts,
    getAllTags: mockGetAllTags,
    getPostBySlug: mockGetPostBySlug,
    getAdjacentPosts: mockGetAdjacentPosts,
    isPostVisible: mockIsPostVisible,
    getAllProjects: mockGetAllProjects,
    getFeaturedProjects: mockGetFeaturedProjects,
    getCaseStudyProjects: mockGetCaseStudyProjects,
    getProjectBySlug: mockGetProjectBySlug,
  };
});

import HomePage from "@/app/page";
import ProjectsPage from "@/app/projects/page";
import ProjectDetailPage, {
  generateMetadata as generateProjectMetadata,
  generateStaticParams as generateProjectParams,
} from "@/app/projects/[slug]/page";
import BlogIndexPage from "@/app/blog/page";
import BlogPostPage, {
  generateMetadata as generateBlogMetadata,
  generateStaticParams as generateBlogParams,
} from "@/app/blog/[slug]/page";
import NotFound from "@/app/not-found";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { GET as getRss } from "@/app/rss.xml/route";
import SiteOpenGraphImage from "@/app/opengraph-image";
import BlogOpenGraphImage, {
  generateStaticParams as generateBlogOgParams,
} from "@/app/blog/[slug]/opengraph-image";
import ProjectOpenGraphImage, {
  generateStaticParams as generateProjectOgParams,
} from "@/app/projects/[slug]/opengraph-image";

const SAMPLE_POST = {
  slug: "aws-failover",
  title: "Multi-Region AWS Failover",
  date: "2026-11-18",
  summary: "Practical notes on failover.",
  tags: ["aws", "systems"],
  draft: false,
  readingTimeMinutes: 4,
  wordCount: 750,
  content: "## Setup\nBody text.",
  headings: [
    { id: "setup", text: "Setup", level: 2 as const },
    { id: "verify", text: "Verify", level: 2 as const },
  ],
};

const SAMPLE_PROJECT = {
  slug: "scribe-rs",
  title: "Scribe RS",
  year: "2026",
  summary: "Multi-OS Rust guide recorder.",
  role: "Creator",
  stack: ["Rust", "Tauri"],
  github: "https://github.com/joanB0ix/scribe",
  live: "https://scribe.example.com",
  featured: true,
  hasCaseStudy: true,
  order: 1,
  content: "## Overview\nRust desktop app.",
  headings: [{ id: "overview", text: "Overview", level: 2 as const }],
  readingTimeMinutes: 3,
};

describe("App Router pages, metadata, feeds, and OG routes", () => {
  beforeEach(() => {
    mockNotFound.mockClear();
    mockGetAllPosts.mockReturnValue([]);
    mockGetAllTags.mockReturnValue([]);
    mockGetPostBySlug.mockReturnValue(null);
    mockGetAdjacentPosts.mockReturnValue({ prev: null, next: null });
    mockIsPostVisible.mockReturnValue(true);
    mockGetAllProjects.mockReturnValue([]);
    mockGetFeaturedProjects.mockReturnValue([]);
    mockGetCaseStudyProjects.mockReturnValue([]);
    mockGetProjectBySlug.mockReturnValue(null);
  });

  it("renders HomePage (empty and populated), ProjectsPage, BlogIndexPage, and NotFound cleanly", () => {
    const { unmount } = render(<HomePage />);
    expect(screen.getByRole("heading", { level: 1, name: "Joan Boix" })).toBeInTheDocument();
    expect(screen.getByText("work")).toBeInTheDocument();
    expect(screen.queryByText("// in progress")).not.toBeInTheDocument();
    expect(screen.queryByText("// no posts yet")).not.toBeInTheDocument();
    unmount();

    mockGetFeaturedProjects.mockReturnValue([SAMPLE_PROJECT]);
    mockGetAllPosts.mockReturnValue([SAMPLE_POST]);
    const h2 = render(<HomePage />);
    expect(screen.getByText("Scribe RS")).toBeInTheDocument();
    expect(screen.getByText("Multi-Region AWS Failover")).toBeInTheDocument();
    h2.unmount();

    mockGetAllProjects.mockReturnValue([SAMPLE_PROJECT]);
    const p1 = render(<ProjectsPage />);
    expect(screen.getByText("Scribe RS")).toBeInTheDocument();
    p1.unmount();

    mockGetAllProjects.mockReturnValue([]);
    const p2 = render(<ProjectsPage />);
    expect(screen.getByText("// nothing shipped here yet")).toBeInTheDocument();
    p2.unmount();

    mockGetAllPosts.mockReturnValue([SAMPLE_POST]);
    mockGetAllTags.mockReturnValue(["aws", "systems"]);
    const b1 = render(<BlogIndexPage />);
    expect(screen.getByText("Multi-Region AWS Failover")).toBeInTheDocument();
    b1.unmount();

    render(<NotFound />);
    expect(screen.getByText("This path does not exist.")).toBeInTheDocument();
  });

  it("renders BlogPostPage, generates metadata/params, and triggers notFound for placeholders/missing posts", async () => {
    expect(await generateBlogParams()).toEqual([{ slug: "__placeholder__" }]);
    expect(
      await generateBlogMetadata({ params: Promise.resolve({ slug: "__placeholder__" }) })
    ).toEqual({});
    await expect(
      BlogPostPage({ params: Promise.resolve({ slug: "__placeholder__" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(
      BlogPostPage({ params: Promise.resolve({ slug: "missing" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mockGetAllPosts.mockReturnValue([SAMPLE_POST]);
    mockGetPostBySlug.mockReturnValue(SAMPLE_POST);
    mockGetAdjacentPosts.mockReturnValue({
      prev: { ...SAMPLE_POST, slug: "older", title: "Older Post" },
      next: { ...SAMPLE_POST, slug: "newer", title: "Newer Post" },
    });

    expect(await generateBlogParams()).toEqual([{ slug: "aws-failover" }]);
    const meta = await generateBlogMetadata({
      params: Promise.resolve({ slug: "aws-failover" }),
    });
    expect(meta.title).toBe("Multi-Region AWS Failover");

    const jsx = await BlogPostPage({
      params: Promise.resolve({ slug: "aws-failover" }),
    });
    render(jsx);
    expect(
      screen.getByRole("heading", { level: 1, name: "Multi-Region AWS Failover" })
    ).toBeInTheDocument();
    expect(screen.getByText("Older Post")).toBeInTheDocument();
    expect(screen.getByText("Newer Post")).toBeInTheDocument();
  });

  it("renders ProjectDetailPage, generates metadata/params, and triggers notFound cleanly", async () => {
    expect(await generateProjectParams()).toEqual([{ slug: "__placeholder__" }]);
    expect(
      await generateProjectMetadata({
        params: Promise.resolve({ slug: "__placeholder__" }),
      })
    ).toEqual({});
    await expect(
      ProjectDetailPage({ params: Promise.resolve({ slug: "__placeholder__" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(
      ProjectDetailPage({ params: Promise.resolve({ slug: "missing" }) })
    ).rejects.toThrow("NEXT_NOT_FOUND");

    mockGetCaseStudyProjects.mockReturnValue([SAMPLE_PROJECT]);
    mockGetProjectBySlug.mockReturnValue(SAMPLE_PROJECT);

    expect(await generateProjectParams()).toEqual([{ slug: "scribe-rs" }]);
    const meta = await generateProjectMetadata({
      params: Promise.resolve({ slug: "scribe-rs" }),
    });
    expect(meta.title).toBe("Scribe RS");

    const jsx = await ProjectDetailPage({
      params: Promise.resolve({ slug: "scribe-rs" }),
    });
    render(jsx);
    expect(
      screen.getByRole("heading", { level: 1, name: "Scribe RS" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /live demo/i })).toHaveLength(2);
  });

  it("generates robots, sitemap, RSS response, and OG images", async () => {
    mockGetAllPosts.mockReturnValue([SAMPLE_POST]);
    mockGetCaseStudyProjects.mockReturnValue([SAMPLE_PROJECT]);
    mockGetPostBySlug.mockReturnValue(SAMPLE_POST);
    mockGetProjectBySlug.mockReturnValue(SAMPLE_PROJECT);

    expect(robots().sitemap).toContain("/sitemap.xml");
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((u) => u.endsWith("/blog/aws-failover"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/projects/scribe-rs"))).toBe(true);

    const rssResponse = getRss();
    expect(rssResponse.headers.get("Content-Type")).toContain("application/rss+xml");
    expect(await rssResponse.text()).toContain("Multi-Region AWS Failover");

    // Open Graph images (found + fallback)
    expect(SiteOpenGraphImage()).toBeDefined();
    expect(await generateBlogOgParams()).toEqual([{ slug: "aws-failover" }]);
    expect(
      await BlogOpenGraphImage({
        params: Promise.resolve({ slug: "aws-failover" }),
      })
    ).toBeDefined();
    mockGetPostBySlug.mockReturnValue(null);
    expect(
      await BlogOpenGraphImage({
        params: Promise.resolve({ slug: "missing" }),
      })
    ).toBeDefined();

    expect(await generateProjectOgParams()).toEqual([{ slug: "scribe-rs" }]);
    expect(
      await ProjectOpenGraphImage({
        params: Promise.resolve({ slug: "scribe-rs" }),
      })
    ).toBeDefined();
    mockGetProjectBySlug.mockReturnValue(null);
    expect(
      await ProjectOpenGraphImage({
        params: Promise.resolve({ slug: "missing" }),
      })
    ).toBeDefined();
  });
});
