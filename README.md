# elijaharenas.blog

Personal site of Eli Arenas. Astro static site, deployed to Cloudflare Pages.

## How to write a new post

The post workflow is intentionally minimal:

1. Create a new `.md` file in `src/content/posts/`. Filename = URL slug. Use lowercase, hyphens, no spaces.
   - Example: `src/content/posts/my-trip-to-taos.md` → `elijaharenas.blog/posts/my-trip-to-taos/`

2. Add frontmatter at the top of the file:
   ```yaml
   ---
   title: "My Trip to Taos"
   description: "What I learned spending a weekend in a small New Mexico town."
   pubDate: 2026-06-15
   category: "Travel"          # optional: Travel / Lifestyle / Building / Meta / etc.
   location: "Taos, NM"        # optional: where you were when you wrote it
   coverImage: "/images/taos.jpg"  # optional: hero image path
   draft: false                # set to true to hide from production
   ---
   ```

3. Write the post body below the frontmatter. Standard markdown + HTML works. Use `#`, `##`, `##`, etc. for headings.

4. Either:
   - **Tell the AI** ("write a post about X" — it does the file creation + commit + push + deploy)
   - **Do it yourself:** `git add -A && git commit -m "new post: X" && git push` — Cloudflare Pages auto-deploys on every push to `main`

That's it. No CMS, no build commands to remember, no third-party services.

## Project structure

```
src/
├── content/posts/      # Drop new .md files here. Each becomes a post.
├── layouts/            # BaseLayout.astro — shared by all pages
├── pages/              # File-system routing
│   ├── index.astro     # Homepage
│   ├── about.astro     # About page
│   ├── now.astro       # "What I'm doing now" page
│   ├── 404.astro       # Not-found page
│   ├── posts/
│   │   ├── index.astro # Posts archive
│   │   └── [id].astro  # Dynamic post page (one URL per .md file)
│   └── rss.xml.ts      # RSS feed generator
├── styles/global.css   # All styles. Single file, custom properties for tokens.
└── content.config.ts   # Zod schema defining what post frontmatter is valid

public/                 # Static files served as-is. Favicon, robots.txt, etc.
astro.config.mjs        # Astro config
package.json
```

## Tech stack

- **Astro 6** — static site generator, builds `src/` → `dist/`
- **Plain CSS** (no Tailwind, no PostCSS plugin) — custom properties for design tokens
- **TypeScript** for the content schema (Zod)
- **Cloudflare Pages** for hosting (free tier, builds + deploys on every push to `main`)

## Local dev

```bash
npm install
npm run dev      # http://localhost:4321 with hot reload
npm run build    # produces ./dist
npm run preview  # serve ./dist locally to verify
```

## Deploy

Push to `main` on GitHub → Cloudflare Pages automatically builds and deploys. Takes ~30-60s.

## Domain

`elijaharenas.blog` (managed via Cloudflare, nameservers point to howard.ns + tara.ns).

DNS lives in Cloudflare. SSL is auto-issued via Google Trust Services.

## Design notes

The site is intentionally *not* the dark/professional UNH aesthetic. This is the personal/human side:
- Warm cream background (`#faf6f0`), terracotta accent (`#c44536`), soft orange secondary
- Editorial serif headlines (Fraunces), readable serif body (EB Garamond), clean sans (Inter)
- Generous whitespace, photos do the heavy lifting
- The single accent color (`#c44536`) ties the three sites (Zia, UNH, this one) together visually

The holding company site is the suit. This is the t-shirt.
