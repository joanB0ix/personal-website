import { ArrowUpRight, FileDown } from "lucide-react";
import type { SocialLink } from "@/data/site";
import { cn } from "@/lib/format";
import { SectionHeader } from "@/components/section-header";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ExternalLink } from "@/components/ui/external-link";

interface ContactSectionProps {
  email: string;
  socials: readonly SocialLink[];
  resumeUrl?: string;
}

export function ContactSection({
  email,
  socials,
  resumeUrl,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="scroll-mt-20 pt-12 pb-4"
    >
      <SectionHeader index="04" label="contact" />

      <p className="max-w-xl text-[15px] leading-7 text-fg-muted">
        Feel free to reach out about software engineering or anything on this
        site. Email is the fastest way to get a reply.
      </p>

      <div className="mt-6">
        <CopyEmailButton email={email} />
      </div>

      <div
        className={cn(
          "mt-8 grid gap-3 border-t border-border pt-6",
          resumeUrl ? "sm:grid-cols-2" : "sm:grid-cols-3"
        )}
      >
        {socials.map((social) => (
          <ExternalLink
            key={social.label}
            href={social.href}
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
          </ExternalLink>
        ))}

        {resumeUrl ? (
          <a
            href={resumeUrl}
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
  );
}
