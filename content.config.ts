import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    insights: defineCollection({
      type: 'page',
      source: 'insights/*.md',
      schema: z.object({
        title: z.string(),
        description: z.string(),
        category: z.enum(['Amazon PPC', 'Listings & SEO', 'Account Management', 'Walmart', 'Expansion', 'Sourcing', 'Operations']),
        date: z.string(),
        updated: z.string().optional(),
        author: z.string().default('Hive Ecommerce Editorial Team'),
        readingTime: z.number(),
        /** money page this article supports, e.g. `amazon/ppc-management` */
        service: z.string(),
        approval: z.enum(['approved', 'draft', 'hidden']).default('approved'),
      }),
    }),
  },
})
