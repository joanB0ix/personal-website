import { siteConfig } from "@/data/site";
import { getAllPosts, getFeaturedProjects } from "@/lib/content";
import { IdentitySpine } from "@/components/layout/identity-spine";
import { SplitShell } from "@/components/layout/split-shell";
import type { SpineSectionLink } from "@/components/layout/spine-nav";
import { buildIdentitySpineProps } from "@/components/layout/spine-props";
import { NowSection } from "@/components/sections/now-section";
import { ExperienceTimeline } from "@/components/sections/experience-timeline";
import { SelectedProjects } from "@/components/sections/selected-projects";
import { RecentWriting } from "@/components/sections/recent-writing";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const recentPosts = getAllPosts().slice(0, 4);

  const sections: SpineSectionLink[] = [
    { index: "01", id: "now", label: "now" },
    { index: "02", id: "experience", label: "experience" },
  ];

  let nextSectionNumber = 3;
  const projectsIndex =
    featuredProjects.length > 0
      ? String(nextSectionNumber++).padStart(2, "0")
      : undefined;
  if (projectsIndex) {
    sections.push({ index: projectsIndex, id: "projects", label: "projects" });
  }

  const writingIndex =
    recentPosts.length > 0
      ? String(nextSectionNumber++).padStart(2, "0")
      : undefined;
  if (writingIndex) {
    sections.push({ index: writingIndex, id: "writing", label: "writing" });
  }

  const spineProps = buildIdentitySpineProps({
    isHome: true,
    pathname: "/",
    sections,
    hasProjects: featuredProjects.length > 0,
    hasPosts: recentPosts.length > 0,
  });

  return (
    <SplitShell spine={<IdentitySpine {...spineProps} />} footer={<SiteFooter />}>
      <NowSection index="01" items={siteConfig.now} />
      <ExperienceTimeline
        index="02"
        items={siteConfig.experience}
        resumeUrl={siteConfig.resumeUrl}
      />
      <SelectedProjects index={projectsIndex} projects={featuredProjects} />
      <RecentWriting index={writingIndex} posts={recentPosts} />
    </SplitShell>
  );
}
