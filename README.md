# personal-website

Personal website, portfolio, and MDX blog built with **Next.js 16.5** (App Router), **React 19.3**, **TypeScript**, and **Tailwind CSS 4**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customizing Your Content

All content is separated from layout and UI components:

- **Profile, Bio, Socials & Experience:** edit [`src/data/site.ts`](src/data/site.ts)
- **Blog Posts:** add or edit `.mdx` files in [`content/blog/`](content/blog)
- **Projects & Case Studies:** add or edit `.mdx` files in [`content/projects/`](content/projects) (set `hasCaseStudy: true` to render a `/projects/[slug]` page)
- **Resume PDF:** place your resume at `public/resume.pdf`

## Features

- Minimal editorial design (`Newsreader` + `Geist` + `Geist Mono`) with subtle terminal details and warm amber accents
- Zero-flash light & dark mode following OS preference with persistent manual toggle
- Native `<dialog>` `⌘K` command palette for navigating pages, posts, projects, and actions
- Local MDX pipeline with Shiki dual-theme syntax highlighting, one-click code copy, callouts, terminal snippets, and sticky table of contents
- Auto-generated Open Graph social cards (`opengraph-image.tsx`), RSS 2.0 feed (`/rss.xml`), `sitemap.xml`, and `robots.txt`

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — verify TypeScript and build static/production output
- `npm run lint` — run ESLint
