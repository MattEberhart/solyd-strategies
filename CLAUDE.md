# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

No test suite is configured.

## Architecture

This is a **Next.js App Router** portfolio site for Solyd Strategies (digital marketing/design/content creation).

### Routing structure

- `app/` — all pages use the App Router with `page.tsx` files
- `app/work/` — static category pages (animation-motion, print-media, editorial-copy, graphic-design, ux-design) plus a `[slug]/` dynamic route
- `app/blog/` — listing page + `[slug]/` dynamic route for individual posts
- `components/` — shared layout components (Navigation, Footer, Hero, ProjectCard, SocialLinks)

### Blog system

Blog posts are **Markdown files** in `content/blog/`. The `lib/blog.ts` utility reads them at build time using `gray-matter` (frontmatter) and `remark`/`remark-html` (Markdown → HTML). Required frontmatter fields: `title`, `date`, `excerpt`, `category`. Optional: `imageUrl`.

To add a blog post, create a `.md` file in `content/blog/` with the appropriate frontmatter — the slug is derived from the filename.

### Work/portfolio

Work categories are **hardcoded** in `app/work/page.tsx` as a `workCategories` array. Individual category pages live at `app/work/[category-slug]/page.tsx`. Adding a new category requires both adding it to the array and creating its page file.

### Styling

Tailwind CSS v4 with PostCSS. Global styles in `app/globals.css`. Fonts: Geist Sans + Geist Mono (Google Fonts, loaded in `app/layout.tsx`).

### Images

Next.js `<Image>` is used for optimized images. Remote images from `images.unsplash.com` are allowlisted in `next.config.ts`. Blog post images loaded via plain `<img>` tags in Markdown content (not Next.js optimized).

### Deployment

Vercel, deployed to `iad1` region. Config in `vercel.json`.

### Scripts

`scripts/` contains one-off Node.js scripts (`fetch-blog-posts.js`, `fetch-content.js`, etc.) used to extract/generate content — not part of the build pipeline.
