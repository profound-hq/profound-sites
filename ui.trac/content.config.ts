import { defineCollection, defineContentConfig } from "@nuxt/content";
import { resolve } from "path";
import { contentSchema } from "@pro/shared/schema/articles";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: {
        cwd: resolve("../content.trac-article"),
        include: "**/*.md",
      },
      schema: contentSchema,
    }),
  },
});
