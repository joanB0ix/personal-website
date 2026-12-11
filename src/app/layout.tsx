import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/data/site";
import {
  getAllPosts,
  getAllProjects,
  resolveProjectPrimaryLink,
} from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { buildColorSchemeInitScript } from "@/lib/theme";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandPalette } from "@/components/command-palette";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.tagline,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: `${siteConfig.name} Writing RSS` },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
};

const colorSchemeInitScript = buildColorSchemeInitScript();

export default function RootLayout({ children }: LayoutProps<"/">) {
  const posts = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    date: formatDisplayDate(post.date),
  }));

  const projects = getAllProjects().map((project) => {
    const primary = resolveProjectPrimaryLink(project);
    return {
      slug: project.slug,
      title: project.title,
      year: project.year,
      href: primary?.href ?? "/projects",
      external: primary?.external ?? false,
    };
  });

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <head>
        <meta
          name="color-scheme"
          content="light dark"
          suppressHydrationWarning
        />
        <script
          dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-accent focus:bg-bg-elevated focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-fg"
        >
          Skip to content
        </a>

        <SiteHeader shortHandle={siteConfig.shortHandle} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <CommandPalette
          email={siteConfig.email}
          posts={posts}
          projects={projects}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
