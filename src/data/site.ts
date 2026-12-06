export interface ExperienceRole {
  title: string;
  period: string;
  workMode?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  department?: string;
  period: string;
  location: string;
  url?: string;
  roles: ExperienceRole[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const siteConfig = {
  name: "Joan Boix",
  shortHandle: "joan",
  role: "Software Development Engineer II",
  location: "Madrid, ES",
  availability: "Full-stack & distributed systems",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://joanboix.dev"),
  email: "joanboixavalos@gmail.com",
  // Set to "/resume.pdf" once you place your file in public/resume.pdf
  resumeUrl: undefined as string | undefined,
  tagline:
    "Software engineer focused on resilient web architecture, full-stack craft, and systems that scale cleanly.",
  about: [
    "I'm a Software Development Engineer II working on Amazon Business registration systems—spanning React and TypeScript frontends, Java and Spring Boot services, AWS infrastructure-as-code, and GenAI integrations.",
    "This is my corner of the web for upcoming personal builds, engineering notes worth sharing, and lessons picked up shipping production software.",
  ],
  socials: [
    {
      label: "GitHub",
      handle: "@joanB0ix",
      href: "https://github.com/joanB0ix",
    },
    {
      label: "LinkedIn",
      handle: "in/joanboixavalos",
      href: "https://www.linkedin.com/in/joanboixavalos/",
    },
    {
      label: "X / Twitter",
      handle: "@JoanBoixAv",
      href: "https://x.com/JoanBoixAv",
    },
  ] satisfies SocialLink[],
  experience: [
    {
      company: "Amazon",
      department: "Amazon Business · Registration Systems",
      period: "Aug 2023 — Present",
      location: "Madrid, ES",
      url: "https://www.amazon.com",
      roles: [
        {
          title: "Software Development Engineer II",
          period: "Nov 2025 — Present",
          workMode: "On-site",
          summary:
            "Full-stack ownership across Amazon Business registration experiences, from React & TypeScript UIs to Java/Spring Boot services and AWS IaC.",
          highlights: [
            "To expand Amazon Business discovery beyond gated flows, engineered full-stack capabilities for the unauthenticated Amazon Business experience, removing upfront account friction so prospective buyers could explore offerings before registering.",
            "To bring AI-assisted workflows into the team's product surface, drove GenAI integrations end-to-end across backend services and AWS infrastructure, accelerating practical adoption in production.",
            "To raise engineering velocity and quality across the squad, mentored teammates on full-stack architecture, design reviews, and operational best practices.",
          ],
          stack: [
            "TypeScript",
            "React",
            "Java",
            "Spring Boot",
            "AWS",
            "IaC",
            "GenAI",
          ],
        },
        {
          title: "Software Development Engineer I",
          period: "Aug 2023 — Nov 2025",
          workMode: "Hybrid",
          summary:
            "Built and scaled customer-facing registration flows and distributed AWS infrastructure for Amazon Business.",
          highlights: [
            "To eliminate single-region dependencies for critical registration workflows, expanded core services and AWS infrastructure-as-code for multi-region resilience, strengthening availability and failover readiness across regions.",
            "To reduce friction for first-time business visitors, delivered end-to-end frontend and backend features for the Amazon Business guest experience, streamlining entry into the registration funnel.",
          ],
          stack: ["React", "TypeScript", "Java", "Spring Boot", "AWS", "IaC"],
        },
      ],
    },
    {
      company: "HP",
      period: "Mar 2023 — Jul 2023",
      location: "Valencia, ES",
      url: "https://www.hp.com",
      roles: [
        {
          title: "Cloud Solutions Developer Intern",
          period: "Mar 2023 — Jul 2023",
          workMode: "Hybrid",
          summary:
            "Backend API engineering for a centralized cloud platform simulating printers for automated QA.",
          highlights: [
            "To relieve QA testing bottlenecks on a centralized cloud printer-simulation system, developed new API endpoints and optimized existing backend call paths in Python, Go, and AWS—improving API call speeds by up to 2×.",
          ],
          stack: ["Python", "Go", "AWS", "Cloud Computing"],
        },
      ],
    },
    {
      company: "Amazon",
      department: "Amazon Business · Internship",
      period: "Jun 2022 — Sep 2022",
      location: "Madrid, ES",
      url: "https://www.amazon.com",
      roles: [
        {
          title: "Software Development Engineer Intern",
          period: "Jun 2022 — Sep 2022",
          workMode: "Hybrid",
          summary:
            "Internal operational tooling for Amazon Business registration workflows.",
          highlights: [
            "To reduce recurring on-call operational load caused by manual registration cancellations, designed and implemented a cancellation workflow inside an internal console—coordinating across multiple partner teams to deliver end-to-end integration.",
          ],
          stack: ["Java", "Systems Design", "Internal Tooling"],
        },
      ],
    },
    {
      company: "Cleverpy",
      period: "Apr 2021 — May 2022",
      location: "Valencia, ES",
      roles: [
        {
          title: "Full Stack Developer",
          period: "Apr 2021 — May 2022",
          workMode: "Remote · Part-time",
          summary:
            "Full-stack replacement of a legacy enterprise master data platform.",
          highlights: [
            "To replace an aging legacy system serving 100k+ objects across 5 countries, built a modern Master Data Management (MDM) tool using React, Java, and Spring Boot—delivering unified data governance and faster, more reliable performance.",
          ],
          stack: ["React", "Java", "Spring Boot"],
        },
      ],
    },
  ] satisfies ExperienceItem[],
} as const;
