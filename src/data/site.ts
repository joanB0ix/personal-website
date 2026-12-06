export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  url?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  // Replace these placeholders with your own details whenever you're ready.
  name: "Joan Boix",
  shortHandle: "joan",
  role: "Software Engineer",
  location: "Barcelona, ES",
  availability: "Building thoughtful software & developer tools",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://joanboix.dev"),
  email: "joanboixavalos@gmail.com",
  resumeUrl: "/resume.pdf",
  tagline:
    "Software engineer focused on resilient web architecture, crisp interfaces, and systems that age well.",
  about: [
    "I design and engineer fast, maintainable web applications across the full stack—caring equally about distributed reliability under the hood and quiet, editorial clarity on the surface.",
    "This is my corner of the web: a living archive of things I've built, engineering notes worth sharing, and lessons picked up shipping production software.",
  ],
  socials: [
    {
      label: "GitHub",
      handle: "@joanB0ix",
      href: "https://github.com/joanB0ix",
    },
    {
      label: "LinkedIn",
      handle: "in/joanboix",
      href: "https://linkedin.com/in/joanboix",
    },
    {
      label: "X / Twitter",
      handle: "@joanb0ix",
      href: "https://x.com/joanb0ix",
    },
  ] satisfies SocialLink[],
  experience: [
    {
      company: "Acme Systems",
      role: "Senior Software Engineer",
      period: "2024 — Present",
      location: "Remote · Europe",
      url: "https://example.com",
      summary:
        "Leading frontend architecture and developer experience for a high-throughput observability platform.",
      highlights: [
        "Re-architected the query explorer and trace timeline in React and TypeScript, cutting p95 interaction latency by 58%.",
        "Designed a shared design system and CLI scaffolding workflow adopted across 4 product squads.",
        "Built streaming ingestion endpoints and edge-cached dashboards serving millions of daily spans.",
      ],
      stack: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL"],
    },
    {
      company: "Northstar Labs",
      role: "Full-Stack Software Engineer",
      period: "2022 — 2024",
      location: "Barcelona, ES",
      url: "https://example.com",
      summary:
        "Built customer-facing web applications, real-time collaboration primitives, and internal tooling.",
      highlights: [
        "Shipped real-time document presence and optimistic state sync with deterministic conflict resolution.",
        "Introduced automated visual regression and contract testing, reducing production rollbacks by 40%.",
        "Mentored engineers on API ergonomics, accessibility, and pragmatic performance profiling.",
      ],
      stack: ["TypeScript", "Next.js", "Go", "Redis", "Tailwind CSS"],
    },
    {
      company: "Studio Meridian",
      role: "Software Engineer",
      period: "2020 — 2022",
      location: "Barcelona, ES",
      summary:
        "Developed interactive web products, content platforms, and design-forward client applications.",
      highlights: [
        "Delivered high-craft web applications with sub-second LCP and strong Core Web Vitals scores.",
        "Built headless publishing pipelines and custom editorial tooling for technical teams.",
      ],
      stack: ["React", "TypeScript", "GraphQL", "CSS", "Vercel"],
    },
  ] satisfies ExperienceItem[],
} as const;
