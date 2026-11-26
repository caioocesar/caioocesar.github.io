import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ en: z.string(), pt: z.string() });

/**
 * Projects: one Markdown file per project per language, in src/content/projects/<lang>/<slug>.md.
 * The entry id is "<lang>/<slug>". Add a project by adding both files; pages are generated from them.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      status: z.enum(['public-beta', 'in-development', 'private-research']),
      statusNote: z.string().optional(),
      tagline: z.string(),
      summary: z.string(),
      description: z.string().max(200),
      role: z.string(),
      period: z.string(),
      source: z.string(),
      logo: image().optional(),
      stack: z.array(z.string()),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      features: z
        .array(
          z.object({
            name: z.string(),
            detail: z.string(),
            state: z.enum(['available', 'beta', 'experimental', 'in-progress', 'planned']),
          }),
        )
        .default([]),
      architecture: z
        .object({
          caption: z.string(),
          layers: z.array(
            z.object({
              name: z.string(),
              nodes: z.array(z.object({ label: z.string(), detail: z.string().optional() })),
            }),
          ),
          note: z.string().optional(),
        })
        .optional(),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string() }))
        .default([]),
      updated: z.coerce.date(),
    }),
});

/** Open source pull requests. Bilingual fields live side by side in one JSON file. */
const contributions = defineCollection({
  loader: file('src/data/contributions.json'),
  schema: z.object({
    project: z.string(),
    repo: z.string(),
    number: z.number(),
    url: z.url(),
    title: z.string(),
    status: z.enum(['merged', 'review']),
    date: z.string(),
    mergedBy: z.string().optional(),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number(),
    issue: z.object({ label: z.string(), url: z.url() }).optional(),
    problem: localized,
    solution: localized,
    tests: localized,
    maintainer: localized.optional(),
  }),
});

export const collections = { projects, contributions };
