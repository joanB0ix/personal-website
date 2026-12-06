import GithubSlugger from "github-slugger";

export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ReadingStats {
  wordCount: number;
  readingTimeMinutes: number;
}

const WORDS_PER_MINUTE = 220;

export function computeReadingStats(markdown: string): ReadingStats {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/[#[\]()>-]/g, " ")
    .trim();

  const wordCount = cleaned ? cleaned.split(/\s+/).length : 0;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return { wordCount, readingTimeMinutes };
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const slugger = new GithubSlugger();
  const headings: HeadingItem[] = [];
  const lines = markdown.split("\n");
  let inCodeFence = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = match[2]
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_~]/g, "")
      .trim();

    if (!text) continue;
    headings.push({ id: slugger.slug(text), text, level });
  }

  return headings;
}
