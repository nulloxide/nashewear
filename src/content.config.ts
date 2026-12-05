import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingual = z.object({ fa: z.string(), en: z.string() });

// One file per product in src/content/products. The file name is the product's address.
const products = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      /** Position in the collection; smaller numbers come first. */
      order: z.number(),
      /** Set to false to hide a product without deleting it. */
      published: z.boolean().default(true),
      kind: z.enum(['tee', 'polo', 'sweatshirt', 'cardigan']),
      name: bilingual,
      blurb: bilingual,
      /** Colour keys from src/data/catalog.ts. */
      colours: z.array(z.string()).min(1),
      /** Fit keys from src/data/catalog.ts, each with its price in toman. */
      options: z.array(z.object({ fit: z.string(), price: z.number().int().positive() })).min(1),
      notes: z.object({ fa: z.array(z.string()), en: z.array(z.string()) }).optional(),
      /**
       * The garment on its own, with a transparent background, one per colour where there is one.
       * The first is the picture used across the site. `worn: true` means it is a person wearing it,
       * which keeps it off the hanging rail.
       */
      cuts: z.array(z.object({ colour: z.string(), image: image(), worn: z.boolean().default(false) })).min(1),
      /** Photos for the product page. `colour` says which colour the photo shows. */
      images: z
        .array(
          z.object({
            src: image(),
            colour: z.string().optional(),
            /** What the photo shows; the page turns it into a description in both languages. */
            view: z.enum(['sheet', 'flat', 'front', 'back', 'detail', 'styled', 'poster']).optional(),
            /** A hand-written description, if the automatic one is not enough. */
            alt: bilingual.optional(),
          }),
        )
        .min(1),
      /** A square close-up of the embroidery. */
      detail: image(),
    }),
});

export const collections = { products };
