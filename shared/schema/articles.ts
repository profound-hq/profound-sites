import { z } from "zod";

export const contentSchema = z.object({
  title: z.string(),
  publishedAt: z.coerce.date(),
  tags: z.array(z.string()),
  image: z.string(),
});
