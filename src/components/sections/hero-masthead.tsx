import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface HeroMastheadProps {
  name: string;
  role: string;
  location: string;
  availability: string;
  tagline: string;
  about: readonly string[];
}

export function HeroMasthead({
  name,
  role,
  location,
  availability,
  tagline,
  about,
}: HeroMastheadProps) {
  return (
    <section aria-labelledby="intro-heading" className="pb-16 sm:pb-20">
      <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
        <span className="inline-flex items-center gap-2 text-fg-muted">
          <span
            className="h-2 w-2 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{role}</span>
        </span>
        <span aria-hidden="true">·</span>
        <span>{location}</span>
        <span aria-hidden="true" className="hidden sm:inline">
          ·
        </span>
        <span className="hidden sm:inline">{availability}</span>
      </div>

      <h1
        id="intro-heading"
        className="font-serif text-4xl font-medium tracking-tight text-fg sm:text-5xl sm:leading-[1.12]"
      >
        {name}
        <span className="terminal-cursor" aria-hidden="true" />
      </h1>

      <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-fg-muted italic sm:text-2xl">
        {tagline}
      </p>

      <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-7 text-fg-muted">
        {about.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-fg underline decoration-accent decoration-1 underline-offset-4 transition-colors hover:text-accent"
        >
          <span>explore projects</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-accent"
        >
          <span>read the blog</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="#contact"
          className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-accent"
        >
          <span>get in touch</span>
        </Link>
      </div>
    </section>
  );
}
