import { resolveSiteUrl } from "@/lib/format";
import type {
  ExperienceHighlight,
  ExperienceItem,
  ExperienceRole,
  NowItem,
  NowItemLink,
  SocialLink,
} from "@/lib/site-types";

export type {
  ExperienceHighlight,
  ExperienceItem,
  ExperienceRole,
  NowItem,
  NowItemLink,
  SocialLink,
};

export const siteConfig = {
  name: "Joan Boix",
  shortHandle: "joan",
  role: "Software Development Engineer II",
  company: "Amazon",
  roleLine: "SDE II · Amazon",
  location: "Madrid, ES",
  timeZone: "Europe/Madrid",
  avatarUrl: "/avatar.webp",
  url: resolveSiteUrl(),
  email: "joanboixavalos@gmail.com",
  // Set to "/resume.pdf" once you place your file in public/resume.pdf
  resumeUrl: undefined as string | undefined,
  tagline:
    "Software engineer building full-stack web apps and AWS backend services.",
  bio: "Full-stack engineer on the Amazon Business registration team in Madrid. Most days I work with React, TypeScript, Java, Spring Boot, and AWS, and I use this site to share projects and write about software, personal reflections, and life outside of tech.",
  now: [
    {
      label: "work",
      text: "Building full-stack and GenAI features for unauthenticated business buyers on the Amazon Business registration team in Madrid.",
    },
    {
      label: "building",
      text: "Prototyping new personal software projects outside of work. Public repos and write-ups go up once they are ready.",
      link: {
        label: "github",
        href: "https://github.com/joanB0ix",
        external: true,
      },
    },
    {
      label: "writing",
      text: "Drafting my first posts here: a mix of software engineering notes, personal reflections, and topics outside of tech.",
      link: {
        label: "rss.xml",
        href: "/rss.xml",
      },
    },
  ] satisfies NowItem[],
  socials: [
    {
      label: "GitHub",
      shortLabel: "github",
      handle: "@joanB0ix",
      href: "https://github.com/joanB0ix",
    },
    {
      label: "LinkedIn",
      shortLabel: "linkedin",
      handle: "in/joanboixavalos",
      href: "https://www.linkedin.com/in/joanboixavalos/",
    },
    {
      label: "X / Twitter",
      shortLabel: "x",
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
      featured: true,
      roles: [
        {
          title: "Software Development Engineer II",
          period: "Nov 2025 - Present",
          workMode: "On-site",
          highlights: [
            {
              label: "unauth browsing",
              text: "Amazon Business previously required an account before prospective buyers could browse. I built full-stack changes for the unauthenticated experience so visitors can explore offerings before registering.",
            },
            {
              label: "genai infra",
              text: "As the team adopted AI features, I built GenAI integrations across our backend services and AWS infrastructure so they could run reliably in production.",
            },
            {
              label: "mentorship",
              text: "Mentored teammates through design reviews, code reviews, and on-call handoffs to help them ramp up faster on our codebase.",
            },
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
          highlights: [
            {
              label: "multi-region iac",
              text: "Registration services originally relied on a single region. I expanded core services and AWS infrastructure-as-code for multi-region resilience so traffic can fail over across regions.",
            },
            {
              label: "guest onboarding",
              text: "First-time business visitors hit upfront friction during sign-up. I built frontend and backend features for the Amazon Business guest experience so new users could move through onboarding with fewer blockers.",
            },
          ],
          stack: ["React", "TypeScript", "Java", "Spring Boot", "AWS", "IaC"],
        },
      ],
    },
    {
      company: "HP",
      period: "Mar 2023 - Jul 2023",
      compactPeriod: "2023",
      location: "Valencia, ES",
      url: "https://www.hp.com",
      featured: false,
      roles: [
        {
          title: "Cloud Solutions Developer Intern",
          period: "Mar 2023 - Jul 2023",
          workMode: "Hybrid",
          headlineMetric: "up to 2x faster APIs",
          highlights: [
            {
              label: "qa cloud apis",
              text: "QA workflows were slowed down by our centralized cloud printer simulator. I developed new endpoints and optimized existing API calls in Python, Go, and AWS, which made API responses up to 2x faster.",
            },
          ],
          stack: ["Python", "Go", "AWS", "Cloud Computing"],
        },
      ],
    },
    {
      company: "Amazon",
      department: "Amazon Business · Internship",
      period: "Jun 2022 - Sep 2022",
      compactPeriod: "2022",
      location: "Madrid, ES",
      url: "https://www.amazon.com",
      featured: false,
      roles: [
        {
          title: "Software Development Engineer Intern",
          period: "Jun 2022 - Sep 2022",
          workMode: "Hybrid",
          headlineMetric: "cut routine on-call load",
          highlights: [
            {
              label: "internal tooling",
              text: "Manual registration cancellations added repetitive on-call load for the team. I built a cancellation feature inside an internal console and coordinated with partner teams on backend integrations, which took those routine requests off the on-call queue.",
            },
          ],
          stack: ["Java", "Systems Design", "Internal Tooling"],
        },
      ],
    },
    {
      company: "Cleverpy",
      period: "Apr 2021 - May 2022",
      compactPeriod: "2021 - 2022",
      location: "Valencia, ES",
      featured: false,
      roles: [
        {
          title: "Full Stack Developer",
          period: "Apr 2021 - May 2022",
          workMode: "Remote · Part-time",
          headlineMetric: "100k+ records · 5 countries",
          highlights: [
            {
              label: "mdm replacement",
              text: "An older system managing over 100k objects across 5 countries was slow and hard to maintain. I built features for its replacement in React, Java, and Spring Boot. The new tool unified data governance across all five countries and ran much faster.",
            },
          ],
          stack: ["React", "Java", "Spring Boot"],
        },
      ],
    },
  ] satisfies ExperienceItem[],
} as const;
