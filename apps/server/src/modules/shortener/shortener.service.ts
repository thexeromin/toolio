import { type CreateShortLinkInput } from "@toolio/api";
import { nanoid } from "nanoid";
import { prisma } from "../../lib/prisma";

export const ShortenerService = {
  async createLink(data: CreateShortLinkInput) {
    return await prisma.shortLink.create({
      data: {
        url: data.url,
        slug: data.slug || nanoid(6)
      }
    });
  },

  async getUrl(slug: string) {
    return await prisma.shortLink.update({
      where: { slug },
      data: { clicks: { increment: 1 } }
    });
  }
};
