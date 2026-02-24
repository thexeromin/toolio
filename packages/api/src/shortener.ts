import { z } from "zod";

export const CreateShortLinkSchema = z.object({
  url: z.url("That doesn't look like a valid URL"),
  slug: z.string().min(3).max(15).optional()
});

export type CreateShortLinkInput = z.infer<typeof CreateShortLinkSchema>;

export interface ShortLinkResponse {
  id: string;
  slug: string;
  originalUrl: string;
  shortUrl: string;
  clicks: number;
}
