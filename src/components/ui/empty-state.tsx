import { cn } from "@/lib/format";

interface EmptyStateProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function EmptyState({ label, children, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border bg-bg-subtle/40 px-5 py-6",
        className
      )}
    >
      <p className="font-mono text-xs text-accent">
        {"//"} {label}
      </p>
      <div className="mt-2 max-w-xl text-sm leading-relaxed text-fg-muted">
        {children}
      </div>
    </div>
  );
}
