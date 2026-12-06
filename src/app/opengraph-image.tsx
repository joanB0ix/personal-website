import { siteConfig } from "@/data/site";
import { OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = `${siteConfig.name} | ${siteConfig.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgCard({
    kicker: `~/${siteConfig.shortHandle}`,
    title: siteConfig.name,
    subtitle: siteConfig.tagline,
    meta: siteConfig.role,
  });
}
