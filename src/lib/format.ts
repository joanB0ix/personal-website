export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(parsed);
}

export function formatTimeInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZoneName: "short",
  }).format(date);
}

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export function buildAbsoluteUrl(baseUrl: string, pathname = "/"): string {
  const normalizedBase = normalizeBaseUrl(baseUrl);
  if (pathname === "/") {
    return `${normalizedBase}/`;
  }
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${normalizedBase}${normalizedPath}`;
}

export function resolveSiteUrl(
  env: Record<string, string | undefined> = process.env
): string {
  const explicitUrl = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return normalizeBaseUrl(explicitUrl);
  }
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelUrl) {
    return normalizeBaseUrl(`https://${vercelUrl}`);
  }
  return "https://joanboix.dev";
}

export function extractHostname(url: string): string {
  try {
    return new URL(url).host || "joanboix.dev";
  } catch {
    return "joanboix.dev";
  }
}
