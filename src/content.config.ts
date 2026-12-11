import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

export const collections = {
  brand: defineCollection({
    loader: glob({ pattern: '**/[^_]*.{json,yaml,yml}', base: './src/content/brand' }),
    schema: z.object({
      siteName: z.string(),
      tagline: z.string(),
      domain: z.string(),
      description: z.string(),
      city: z.string(),
      state: z.string(),
      email: z.string().email(),
      ogImage: z.string().url(),
      heroImages: z.array(z.string().url()),
      priceRange: z.string(),
    }),
  }),
};
