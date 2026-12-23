import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada proyecto es un archivo .md en src/content/projects/.
// Para agregar uno nuevo: copiar un archivo existente, cambiar el frontmatter y el texto.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.string().default('✦'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    accent: z.string().default('#6366f1'),
    status: z.enum(['produccion', 'en-desarrollo', 'beta', 'pausado', 'proximamente']),
    statusNote: z.string().optional(),
    stack: z.array(z.string()),
    category: z.string(),
    year: z.number().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
    links: z
      .object({
        live: z.string().url().optional(),
        repo: z.string().url().optional(),
        docs: z.string().url().optional(),
      })
      .default({}),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
