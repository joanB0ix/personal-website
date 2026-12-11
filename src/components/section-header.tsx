import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface SectionHeaderProps {
  index: string;
  label: string;
  actionHref?: string;
  actionLabel?: string;
  meta?: string;
}

export function SectionHeader({
  index,
  label,
  actionHref,
  actionLabel,
  meta,
}: SectionHeaderProps) {
  return (
    <div className="mb-7 flex items-baseline justify-between gap-4 border-b border-border pb-3">
      <h2 className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-fg-subtle">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true">{"//"}</span>
        <span className="text-fg">{label}</span>
      </h2>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      ) : meta ? (
        <span className="font-mono text-[11px] tabular-nums text-fg-subtle">
          {meta}
        </span>
      ) : null}
    </div>
  );
}
