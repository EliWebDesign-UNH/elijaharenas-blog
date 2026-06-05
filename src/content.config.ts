// Content collection schema for blog posts.
// Each post is a .md file in src/content/posts/ with frontmatter that matches this schema.
// Adding a new post = drop a new .md file, commit, push. Auto-deploys.

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  // File-based loader: reads .md and .mdx files from src/content/posts/
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // Optional: 'travel' | 'lifestyle' | 'building' | 'now' | etc. — keep flexible
    category: z.string().optional(),
    // Optional: cover image for the post
    coverImage: z.string().optional(),
    // Optional: post location (for travel posts)
    location: z.string().optional(),
    // Draft flag — set true to keep post out of production builds
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
