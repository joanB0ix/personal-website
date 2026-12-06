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
  availability: "Full-stack & AWS",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://joanboix.dev"),
  email: "joanboixavalos@gmail.com",
  // Set to "/resume.pdf" once you place your file in public/resume.pdf
  resumeUrl: undefined as string | undefined,
  tagline:
    "Software engineer building full-stack web apps and AWS backend services.",
  about: [
    "I'm a Software Development Engineer II on the Amazon Business registration team in Madrid. Most days I work across React and TypeScript on the frontend, Java and Spring Boot on the backend, AWS infrastructure-as-code, and GenAI integrations.",
    "I use this site to keep my work history in one place, publish personal projects as I build them, and write engineering notes worth sharing.",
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
      period: "Aug 2023 - Present",
      location: "Madrid, ES",
      url: "https://www.amazon.com",
      roles: [
        {
          title: "Software Development Engineer II",
          period: "Nov 2025 - Present",
          workMode: "On-site",
          summary:
            "Full-stack work on Amazon Business registration using React, TypeScript, Java, Spring Boot, and AWS IaC.",
          highlights: [
            "Amazon Business previously required an account before prospective buyers could browse. I built full-stack changes for the unauthenticated experience so visitors can explore offerings before registering.",
            "As the team adopted AI features, I built GenAI integrations across our backend services and AWS infrastructure so they could run reliably in production.",
            "Mentored teammates through design reviews, code reviews, and on-call handoffs to help them ramp up faster on our codebase.",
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
          period: "Aug 2023 - Nov 2025",
          workMode: "Hybrid",
          summary:
            "Built customer-facing registration flows and AWS backend infrastructure for Amazon Business.",
          highlights: [
            "Registration services originally relied on a single region. I expanded core services and AWS infrastructure-as-code for multi-region resilience so traffic can fail over across regions.",
            "First-time business visitors hit upfront friction during sign-up. I built frontend and backend features for the Amazon Business guest experience so new users could move through onboarding with fewer blockers.",
          ],
          stack: ["React", "TypeScript", "Java", "Spring Boot", "AWS", "IaC"],
        },
      ],
    },
    {
      company: "HP",
      period: "Mar 2023 - Jul 2023",
      location: "Valencia, ES",
      url: "https://www.hp.com",
      roles: [
        {
          title: "Cloud Solutions Developer Intern",
          period: "Mar 2023 - Jul 2023",
          workMode: "Hybrid",
          summary:
            "Backend API work on a centralized cloud system that simulates printers for QA testing.",
          highlights: [
            "QA workflows were slowed down by our centralized cloud printer simulator. I developed new endpoints and optimized existing API calls in Python, Go, and AWS, which made API responses up to 2x faster.",
          ],
          stack: ["Python", "Go", "AWS", "Cloud Computing"],
        },
      ],
    },
    {
      company: "Amazon",
      department: "Amazon Business · Internship",
      period: "Jun 2022 - Sep 2022",
      location: "Madrid, ES",
      url: "https://www.amazon.com",
      roles: [
        {
          title: "Software Development Engineer Intern",
          period: "Jun 2022 - Sep 2022",
          workMode: "Hybrid",
          summary:
            "Internal tooling for Amazon Business registration support.",
          highlights: [
            "Manual registration cancellations added repetitive on-call load for the team. I built a cancellation feature inside an internal console and coordinated with partner teams on backend integrations, which took those routine requests off the on-call queue.",
          ],
          stack: ["Java", "Systems Design", "Internal Tooling"],
        },
      ],
    },
    {
      company: "Cleverpy",
      period: "Apr 2021 - May 2022",
      location: "Valencia, ES",
      roles: [
        {
          title: "Full Stack Developer",
          period: "Apr 2021 - May 2022",
          workMode: "Remote · Part-time",
          summary:
            "Built a Master Data Management web app to replace an older legacy system.",
          highlights: [
            "An older system managing over 100k objects across 5 countries was slow and hard to maintain. I built features for its replacement in React, Java, and Spring Boot. The new tool unified data governance across all five countries and ran much faster.",
          ],
          stack: ["React", "Java", "Spring Boot"],
        },
      ],
    },
  ] satisfies ExperienceItem[],
} as const;
