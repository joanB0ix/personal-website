import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { CodeBlock } from "@/components/mdx/code-block";

interface CalloutProps {
  type?: "note" | "tip" | "warn";
  title?: string;
  children: React.ReactNode;
}

export function Callout({ type = "note", title, children }: CalloutProps) {
  const label = title ?? type.toUpperCase();
  return (
    <aside className="my-6 rounded-md border border-border bg-bg-subtle px-4 py-3.5">
      <div className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
        [{label}]
      </div>
      <div className="text-sm leading-relaxed text-fg-muted [&>p:first-child]:mt-0 [&>p:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}

interface TerminalProps {
  title?: string;
  command?: string;
  output?: string;
  children?: React.ReactNode;
}

export function Terminal({ title = "zsh", command, output, children }: TerminalProps) {
  return (
    <div className="my-6 overflow-hidden rounded-md border border-border bg-bg-subtle">
      <div className="flex items-center justify-between border-b border-border bg-bg-elevated px-3.5 py-2 font-mono text-[11px] text-fg-subtle">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border-strong" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-border-strong" aria-hidden="true" />
          <span className="h-2 w-2 rounded-full bg-accent/70" aria-hidden="true" />
        </span>
        <span>{title}</span>
      </div>
      <div className="overflow-x-auto px-4 py-3 font-mono text-xs leading-6 text-fg">
        {command ? (
          <div className="whitespace-pre-wrap">
            <span className="mr-2 select-none text-accent">$</span>
            <span>{command}</span>
          </div>
        ) : null}
        {output ? (
          <div className="mt-1 whitespace-pre-wrap text-fg-muted">{output}</div>
        ) : null}
        {children ? <div className="whitespace-pre-wrap [&>p]:m-0">{children}</div> : null}
      </div>
    </div>
  );
}

export function MdxLink({
  href = "",
  children,
  ...props
}: React.ComponentPropsWithoutRef<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

const mdxComponents = {
  a: MdxLink,
  pre: CodeBlock,
  Callout,
  Terminal,
};

interface MdxContentProps {
  source: string;
}

export async function MdxContent({ source }: MdxContentProps) {
  "use cache";

  return (
    <div className="prose-editorial">
      <MDXRemote
        source={source}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  behavior: "wrap",
                  properties: { className: ["heading-anchor"] },
                },
              ],
              [
                rehypePrettyCode,
                {
                  theme: {
                    light: "vitesse-light",
                    dark: "vesper",
                  },
                  keepBackground: false,
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}
