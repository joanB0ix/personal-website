import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  formatDisplayDate,
  getAllPosts,
  getFeaturedProjects,
} from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import { CopyEmailButton } from "@/components/copy-email-button";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl px-5 pt-14 pb-8 sm:px-6 sm:pt-20">
      {/* Editorial Typographic Masthead / About */}
      <section aria-labelledby="intro-heading" className="pb-16 sm:pb-20">
        <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-subtle">
          <span className="inline-flex items-center gap-2 text-fg-muted">
            <span
              className="h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>{siteConfig.role}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>{siteConfig.location}</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">{siteConfig.availability}</span>
        </div>

        <h1
          id="intro-heading"
          className="font-serif text-4xl font-medium tracking-tight text-fg sm:text-5xl sm:leading-[1.12]"
        >
          {siteConfig.name}
          <span className="terminal-cursor" aria-hidden="true" />
        </h1>

        <p className="mt-5 max-w-2xl font-serif text-xl leading-relaxed text-fg-muted italic sm:text-2xl">
          {siteConfig.tagline}
        </p>

        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-7 text-fg-muted">
          {siteConfig.about.map((paragraph, index) => (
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

      {/* 01 // Experience */}
      <section
        id="experience"
        aria-label="Experience"
        className="scroll-mt-20 py-12"
      >
        <SectionHeader
          index="01"
          label="experience"
          actionHref={siteConfig.resumeUrl}
          actionLabel={siteConfig.resumeUrl ? "resume.pdf" : undefined}
        />

        <ol className="space-y-12">
          {siteConfig.experience.map((item) => {
            const hasMultipleRoles = item.roles.length > 1;
            return (
              <li
                key={`${item.company}-${item.period}`}
                className="grid gap-3 sm:grid-cols-[150px_1fr] sm:gap-8"
              >
                <div className="font-mono text-xs text-fg-subtle sm:pt-1">
                  <div>{item.period}</div>
                  <div className="mt-0.5 text-[11px]">{item.location}</div>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="font-serif text-xl font-medium tracking-tight text-fg">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {item.company}
                        </a>
                      ) : (
                        <span>{item.company}</span>
                      )}
                    </h3>
                    {item.department ? (
                      <span className="font-mono text-xs text-fg-subtle">
                        {item.department}
                      </span>
                    ) : null}
                  </div>

                  <div
                    className={
                      hasMultipleRoles
                        ? "mt-4 space-y-7 border-l border-border pl-5"
                        : "mt-2 space-y-4"
                    }
                  >
                    {item.roles.map((role, roleIdx) => (
                      <div key={`${role.title}-${role.period}`} className="relative">
                        {hasMultipleRoles ? (
                          <span
                            className={`absolute top-1.5 -left-[25px] h-2 w-2 rounded-full border ${
                              roleIdx === 0
                                ? "border-accent bg-accent"
                                : "border-border-strong bg-bg"
                            }`}
                            aria-hidden="true"
                          />
                        ) : null}

                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <h4 className="text-[15px] font-medium text-fg">
                            {role.title}
                          </h4>
                          <span className="font-mono text-[11px] text-fg-subtle">
                            {hasMultipleRoles ? `${role.period}` : ""}
                            {hasMultipleRoles && role.workMode ? " · " : ""}
                            {role.workMode ?? ""}
                          </span>
                        </div>

                        <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                          {role.summary}
                        </p>

                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg-muted">
                          {role.highlights.map((bullet, idx) => (
                            <li key={idx} className="flex gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {role.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-border bg-bg-subtle/70 px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 02 // Selected Projects */}
      <section
        id="projects"
        aria-label="Selected Projects"
        className="scroll-mt-20 py-12"
      >
        <SectionHeader
          index="02"
          label="selected projects"
          actionHref="/projects"
          actionLabel="all projects"
        />

        {featuredProjects.length === 0 ? (
          <div className="rounded-md border border-border bg-bg-subtle/40 px-5 py-6">
            <p className="font-mono text-xs text-accent">
              {"//"} in progress
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
              New personal builds and AI-era experiments are currently in the
              works. Check back soon or follow along on{" "}
              <a
                href={siteConfig.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                GitHub
              </a>
              .
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border border-b border-border">
            {featuredProjects.map((project) => (
              <li
                key={project.slug}
                className="grid gap-2 py-5 first:pt-0 sm:grid-cols-[72px_1fr] sm:gap-6"
              >
                <span className="font-mono text-xs text-fg-subtle sm:pt-1">
                  {project.year}
                </span>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-serif text-xl font-medium tracking-tight text-fg">
                      {project.hasCaseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors hover:text-accent"
                        >
                          {project.title}
                        </Link>
                      ) : project.live ?? project.github ? (
                        <a
                          href={project.live ?? project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>

                    <div className="flex items-center gap-3 font-mono text-xs text-fg-muted">
                      {project.hasCaseStudy ? (
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-0.5 text-accent transition-opacity hover:opacity-80"
                        >
                          <span>case study</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ) : null}
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
                        >
                          <span>live</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 transition-colors hover:text-fg"
                        >
                          <span>code</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {project.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] text-fg-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 03 // Recent Writing */}
      <section
        id="writing"
        aria-label="Recent Writing"
        className="scroll-mt-20 py-12"
      >
        <SectionHeader
          index="03"
          label="recent writing"
          actionHref="/blog"
          actionLabel="all posts"
        />

        {recentPosts.length === 0 ? (
          <div className="rounded-md border border-border bg-bg-subtle/40 px-5 py-6">
            <p className="font-mono text-xs text-accent">
              {"//"} no posts yet
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
              Engineering notes and essays are on the way. Subscribe via{" "}
              <Link
                href="/rss.xml"
                className="text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                RSS
              </Link>{" "}
              to catch the first post when it drops.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border border-b border-border">
            {recentPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-1.5 py-5 first:pt-0 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <div className="font-mono text-xs text-fg-subtle sm:pt-1">
                    <time dateTime={post.date}>{formatDisplayDate(post.date)}</time>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium tracking-tight text-fg transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {post.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-fg-subtle">
                      <span>{post.readingTimeMinutes} min read</span>
                      {post.tags.map((tag) => (
                        <span key={tag}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 04 // Contact */}
      <section
        id="contact"
        aria-label="Contact"
        className="scroll-mt-20 pt-12 pb-4"
      >
        <SectionHeader index="04" label="contact" />

        <p className="max-w-xl text-[15px] leading-7 text-fg-muted">
          Always happy to talk about software engineering, developer tools, or
          interesting problems worth solving. The fastest way to reach me is
          email.
        </p>

        <div className="mt-6">
          <CopyEmailButton email={siteConfig.email} />
        </div>

        <div
          className={`mt-8 grid gap-3 border-t border-border pt-6 ${
            siteConfig.resumeUrl ? "sm:grid-cols-2" : "sm:grid-cols-3"
          }`}
        >
          {siteConfig.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-1 rounded-md border border-border px-3.5 py-3 transition-colors hover:border-border-strong hover:bg-bg-subtle/60"
            >
              <span className="flex items-center justify-between gap-2 text-sm text-fg">
                <span>{social.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-fg-subtle transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent">
                {social.handle}
              </span>
            </a>
          ))}

          {siteConfig.resumeUrl ? (
            <a
              href={siteConfig.resumeUrl}
              className="group flex flex-col justify-between gap-1 rounded-md border border-border px-3.5 py-3 transition-colors hover:border-border-strong hover:bg-bg-subtle/60"
            >
              <span className="flex items-center justify-between gap-2 text-sm text-fg">
                <span>Resume</span>
                <FileDown
                  className="h-3.5 w-3.5 shrink-0 text-fg-subtle transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-accent">
                download pdf
              </span>
            </a>
          ) : null}
        </div>
      </section>
    </div>
  );
}
