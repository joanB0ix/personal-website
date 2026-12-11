import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { CodeBlock } from "@/components/mdx/code-block";
import {
  Callout,
  MdxLink,
  Terminal,
} from "@/components/mdx/mdx-primitives";

const MDX_COMPONENTS = {
  a: MdxLink,
  pre: CodeBlock,
  Callout,
  Terminal,
};

const MDX_REMOTE_OPTIONS: MDXRemoteProps["options"] = {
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
        components={MDX_COMPONENTS}
        options={MDX_REMOTE_OPTIONS}
      />
    </div>
  );
}
