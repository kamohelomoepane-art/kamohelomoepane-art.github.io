import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One schema per content type. A wrong value (for example a bad certification status)
// stops the build, so the live site never shows invalid content.

const dateText = z.string(); // free text such as "July 2026" or "2023 to 2026"
const evidence = z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]);

const profile = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    headline: z.string(),
    intro: z.string(),
    terminalLine: z.string(),
    location: z.string().optional(),
    email: z.string().email(),
    phoneDisplay: z.string(),
    phoneLink: z.string(),
    linkedin: z.string().url(),
    github: z.string().url(),
    photo: z.string().optional(),
    photoAlt: z.string().optional(),
    cvFile: z.string(),
    cvUpdated: z.string(),
    showEmail: z.boolean().default(true),
    showPhone: z.boolean().default(true),
  }),
});

const story = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/story' }),
  schema: z.object({ title: z.string(), direction: z.array(z.string()).default([]) }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/education' }),
  schema: z.object({
    title: z.string(),
    level: z.string(),
    institution: z.string().optional(),
    years: dateText,
    status: z.enum(['Completed', 'Awaiting conferral', 'Provisionally accepted']),
    note: z.string().optional(),
    modules: z.array(z.object({ year: z.string(), items: z.array(z.string()) })).default([]),
    distinctions: z.array(z.string()).default([]),
    evidence,
    pendingDocument: z.string().optional(), // a clear note for a document you do not have yet
    order: z.number(),
  }),
});

const certifications = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/certifications' }),
  schema: z.object({
    title: z.string(),
    provider: z.string(),
    kind: z.enum(['Course certificates', 'Certificate']),
    status: z.literal('Completed'), // only completed certifications are accepted on this site
    date: dateText.optional(),
    statement: z.string().optional(), // required wording, shown exactly as written
    topics: z.array(z.string()).default([]),
    evidenceUrl: z.string().url().optional(), // an online verification link
    evidenceUrlLabel: z.string().optional(),
    evidence, // certificate images you choose to publish, stored in public/images/evidence/
    order: z.number(),
  }),
});

const timeline = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/timeline' }),
  schema: z.object({
    date: dateText,
    title: z.string(),
    detail: z.string().optional(),
    state: z.enum(['Done', 'Upcoming']),
    order: z.number(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/skills' }),
  schema: z.object({
    group: z.string(),
    description: z.string().optional(),
    items: z.array(z.string()),
    order: z.number(),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/categories' }),
  schema: z.object({ title: z.string(), description: z.string(), emptyMessage: z.string(), order: z.number() }),
});

const image = z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: reference('categories'),
    type: z.enum(['Lab', 'Guided exercise', 'Personal learning project', 'Demonstration', 'Client work', 'Academic project']),
    status: z.enum(['In Progress', 'Completed']),
    started: dateText.optional(),
    completed: dateText.optional(),
    tools: z.array(z.string()).default([]),
    objective: z.string().optional(),
    problem: z.string().optional(),
    role: z.string().optional(),
    environment: z.string().optional(),
    implementation: z.string().optional(),
    configuration: z.string().optional(),
    screenshots: z.array(image).default([]),
    diagrams: z.array(image).default([]),
    challenges: z.string().optional(),
    troubleshooting: z.string().optional(),
    results: z.string().optional(),
    lessons: z.string().optional(),
    improvements: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    order: z.number().default(100),
  }),
});

const knowledge = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    date: dateText,
    topic: z.string(),
    summary: z.string(),
    origin: z.enum(['My own work', 'Not my own work']),
    source: z.string().optional(), // required in practice when origin is "Not my own work"
  }).refine((d) => d.origin === 'My own work' || !!d.source, {
    message: 'An entry that is not your own work must name its source',
    path: ['source'],
  }),
});

const learning = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/learning' }),
  schema: z.object({
    month: z.string(), // YYYY-MM, used for sorting
    title: z.string(),
    progress: z.string(),
  }),
});

export const collections = {
  profile, story, education, certifications, timeline, skills,
  categories, projects, knowledge, learning,
};
