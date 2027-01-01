import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// PROJECTS collection — the schema mirrors the project page exactly.
// The Apps Script publisher (Step 2) writes one .md file per project here.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    order: z.number().default(99),
    status: z.enum(['live', 'beta', 'soon']).default('live'),
    coverColor: z.enum(['blue', 'red', 'navy']).default('blue'),
    cover: z.string().optional(),           // /images/projects/xxx.png (optional)
    lead: z.string(),
    tags: z.array(z.string()).default([]),
    githubUrl: z.string().optional(),
    docsUrl: z.string().optional(),
    teaserProblem: z.string(),
    teaserChange: z.string(),
    features: z.array(z.object({ title: z.string(), detail: z.string() })).default([]),
    gallery: z.array(z.object({ label: z.string(), src: z.string().optional() })).default([]),
    updates: z.array(z.object({ date: z.string(), title: z.string(), note: z.string() })).default([]),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string(),
    location: z.string(),
    description: z.string(),
    status: z.enum(['upcoming', 'past', 'cancelled']).default('upcoming'),
    registrationUrl: z.string().optional(),
    coverColor: z.enum(['blue', 'red', 'navy']).default('blue'),
    order: z.number().default(99),
    durationMinutes: z.number().int().positive().default(90),
    recurring: z.enum(['weekly']).optional(), // repeats on the weekday of "date"; never goes stale
  }),
});

export const collections = { projects, events };
