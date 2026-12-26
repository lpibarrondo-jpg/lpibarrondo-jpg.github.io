import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIAS } from './config';

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    fecha: z.coerce.date(),
    categoria: z.enum(Object.keys(CATEGORIAS) as [keyof typeof CATEGORIAS, ...(keyof typeof CATEGORIAS)[]]),
    // Los borradores se ven en local (npm run dev) pero no se publican
    borrador: z.boolean().default(false),
    // Idioma del texto y clave que lo empareja con su traducción (la misma en las dos versiones)
    idioma: z.enum(['es', 'en']).default('es'),
    par: z.string().optional(),
  }),
});

export const collections = { articulos };
