import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    authors: defineCollection({
      label: 'Author',
      titleField: 'name',
      schema: z.object({
        name: fields.text(),
        bio: fields.markdown(),
        about: fields.markdown(),
        portrait: fields.image(),
        wildlifePortrait: fields.image().optional(),
        email: fields.email(),
        authorStoreUrl: fields.url(),
      }),
    }),
    books: defineCollection({
      label: 'Books',
      schema: defaultSchema.extend({
        subtitle: fields.text(),
        cover: fields.image(),
        purchaseUrl: fields.url(),
        author: fields.reference('authors'),
      }),
    }),
    events: defineCollection({
      label: 'Events',
      schema: defaultSchema.extend({
        location: fields.text().optional(),
        eventUrl: fields.url().optional(),
      }),
    }),
  },
})
