import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/format";

interface BackLinkProps {
  href: string;
  label: string;
  variant?: "subtle" | "button";
  className?: string;
}

export function BackLink({
  href,
  label,
  variant = "subtle",
  className,
}: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-xs transition-colors",
        variant === "button"
          ? "rounded-md border border-border-strong bg-bg-subtle px-3.5 py-2 text-fg hover:border-accent hover:text-accent"
          : "text-fg-subtle hover:text-accent",
        className
      )}
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
