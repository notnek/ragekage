import { defineCollection, defineContentConfig, z } from '@nuxt/content';

export default defineContentConfig({
  collections: {
    // content/images.yaml: the gif filenames listed on the homepage, each served from public/.
    images: defineCollection({
      type: 'data',
      source: 'images.yaml',
      schema: z.object({
        images: z.array(z.string()),
      }),
    }),
  },
});
