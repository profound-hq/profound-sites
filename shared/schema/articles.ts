import { z } from "zod";

export const contentSchema = z.object({
  title: z.string(),
  featured: z.boolean().default(false),
  readLength: z.coerce.number().default(4),
  publishedAt: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string(),
});
