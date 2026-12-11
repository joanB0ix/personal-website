import { siteConfig } from "@/data/site";
import { BackLink } from "@/components/ui/back-link";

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
      <BackLink
        href="/"
        label={`cd ~/${siteConfig.shortHandle}`}
        variant="button"
        className="mt-8"
      />
    </div>
  );
}
