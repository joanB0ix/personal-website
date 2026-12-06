export const PLACEHOLDER_SLUG = "__placeholder__";

export interface BreadcrumbSegment {
  label: string;
  href: string;
}

export function isPlaceholderSlug(slug: string): boolean {
  return slug === PLACEHOLDER_SLUG;
}

export function buildStaticSlugParams(
  slugs: readonly string[]
): Array<{ slug: string }> {
  if (slugs.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return slugs.map((slug) => ({ slug }));
}

export function getBreadcrumbSegments(pathname: string): BreadcrumbSegment[] {
  const parts = pathname.split("/").filter(Boolean);
  return parts.map((segment, index) => ({
    label: segment,
    href: `/${parts.slice(0, index + 1).join("/")}`,
  }));
}

export function isNavLinkActive(pathname: string, href: string): boolean {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}
