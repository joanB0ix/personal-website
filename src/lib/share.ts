export interface ShareUrls {
  xHref: string;
  linkedInHref: string;
}

export function buildShareUrls(title: string, url: string): ShareUrls {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return {
    xHref: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    linkedInHref: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  };
}
