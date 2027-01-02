import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// "" in a file means "not filled in yet".
const optional = <T extends z.ZodTypeAny>(type: T) => z.preprocess((v) => (v === '' || v === null ? undefined : v), type.optional());
const oneOf = <T extends [string, ...string[]]>(field: string, values: T) =>
  z.enum(values, { errorMap: () => ({ message: `"${field}" must be one of: ${values.join(', ')}.` }) });
const link = z.string().regex(/^(https:\/\/|\/)/, 'A link must start with https:// (or / for a page on this site).');

// TOOLS: one .md file per tool, and a picture with the same name next to it.
// How to add one without code: docs/ADD-A-TOOL.md
const tools = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/tools' }),
  schema: z.object({
    name: z.string().min(1, 'The tool needs a name.').max(40, 'Keep the name under 40 letters.'),
    idea: z.string().min(1, 'Write one sentence about the tool in "idea".').max(160, 'Keep the idea under 160 letters.'),
    status: oneOf('status', ['ready', 'testing', 'soon']).default('soon'),
    offer: optional(oneOf('offer', ['free', 'paid', 'custom'])),
    show: z.boolean().default(true),
    order: z.number().default(50),
    problem: optional(z.string()),
    link: optional(link),
    linkText: optional(z.string()),
    lead: optional(z.string()),
    dataHandling: optional(z.string()),
    deskObject: optional(oneOf('deskObject', ['shelf', 'microphone', 'register', 'phone', 'printer'])),
    features: z.array(z.object({ title: z.string(), detail: z.string() })).default([]),
    updates: z.array(z.object({ date: z.string(), title: z.string(), note: z.string() })).default([]),
  }),
});

// SOCIAL: Instagram and Facebook posts added by hand. YouTube fills itself (src/data/youtube).
const social = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/social' }),
  schema: z.object({
    network: oneOf('network', ['instagram', 'facebook']),
    date: z.coerce.date(),
    text: z.string().min(1, 'Write one line about the post in "text".').max(160, 'Keep the text under 160 letters.'),
    link: z.string().regex(/^https:\/\//, 'The link must start with https://'),
    show: z.boolean().default(true),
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

export const collections = { tools, social, events };
