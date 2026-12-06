import { cn } from "@/lib/format";

interface TagBadgeProps {
  children: React.ReactNode;
  variant?: "bordered" | "plain";
  className?: string;
}

export function TagBadge({
  children,
  variant = "bordered",
  className,
}: TagBadgeProps) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] text-fg-subtle",
        variant === "bordered" &&
          "rounded border border-border bg-bg-subtle/70 px-2 py-0.5",
        className
      )}
    >
      {children}
    </span>
  );
}
