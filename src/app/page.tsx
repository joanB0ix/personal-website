import { siteConfig } from "@/data/site";
import { getAllPosts, getFeaturedProjects } from "@/lib/content";
import { HeroMasthead } from "@/components/sections/hero-masthead";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { RecentWriting } from "@/components/sections/recent-writing";
import { ContactSection } from "@/components/sections/contact-section";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-20">
      <HeroMasthead
        name={siteConfig.name}
        role={siteConfig.role}
        location={siteConfig.location}
        availability={siteConfig.availability}
        tagline={siteConfig.tagline}
        about={siteConfig.about}
      />
      <ExperienceTimeline
        items={siteConfig.experience}
        resumeUrl={siteConfig.resumeUrl}
      />
      <SelectedProjects
        projects={featuredProjects}
        githubUrl={siteConfig.socials[0].href}
      />
      <RecentWriting posts={recentPosts} />
      <ContactSection
        email={siteConfig.email}
        socials={siteConfig.socials}
        resumeUrl={siteConfig.resumeUrl}
      />
    </div>
  );
}
