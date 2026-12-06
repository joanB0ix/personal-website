import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404 {"//"} not found
      </p>
      <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-fg">
        This path does not exist.
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-fg-muted">
        The page you requested may have moved, or the URL has a typo. You can
        head back home or press <code className="font-mono text-fg">⌘K</code>{" "}
        to search the site.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-bg-subtle px-3.5 py-2 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>cd ~/joan</span>
      </Link>
    </div>
  );
}
