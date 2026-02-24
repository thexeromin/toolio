import { type FastifyInstance } from "fastify";
import { type ZodTypeProvider } from "fastify-type-provider-zod";
import { CreateShortLinkSchema } from "@toolio/api";
import { ShortenerService } from "./shortener.service";

export async function shortenerApiRoutes(fastify: FastifyInstance) {
  const app = fastify.withTypeProvider<ZodTypeProvider>();

  app.post(
    "/",
    {
      schema: { body: CreateShortLinkSchema }
    },
    async (req, reply) => {
      const link = await ShortenerService.createLink(req.body);
      return reply.code(210).send(link);
    }
  );
}

export async function shortenerRedirectRoutes(app: FastifyInstance) {
  app.get("/:slug", async (req, reply) => {
    const { slug } = req.params as { slug: string };
    const link = await ShortenerService.getUrl(slug);
    return reply.redirect(link.url);
  });
}
