import { siteConfig } from "@/data/site";
import { getAllPosts, getFeaturedProjects } from "@/lib/content";
import type { IdentitySpineProps } from "@/components/layout/identity-spine";
import type { SpineSectionLink } from "@/components/layout/spine-nav";

/** Builds serializable IdentitySpine props on the server without coupling pages to every field. */
export function buildIdentitySpineProps(options: {
  isHome?: boolean;
  pathname?: string;
  sections?: readonly SpineSectionLink[];
  hasProjects?: boolean;
  hasPosts?: boolean;
}): IdentitySpineProps {
  return {
    name: siteConfig.name,
    shortHandle: siteConfig.shortHandle,
    roleLine: siteConfig.roleLine,
    location: siteConfig.location,
    timeZone: siteConfig.timeZone,
    avatarUrl: siteConfig.avatarUrl,
    bio: siteConfig.bio,
    email: siteConfig.email,
    socials: siteConfig.socials,
    resumeUrl: siteConfig.resumeUrl,
    isHome: options.isHome,
    pathname: options.pathname,
    sections: options.sections,
    hasProjects: options.hasProjects ?? getFeaturedProjects().length > 0,
    hasPosts: options.hasPosts ?? getAllPosts().length > 0,
  };
}
