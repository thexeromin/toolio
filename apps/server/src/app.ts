import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler
} from "fastify-type-provider-zod";
import {
  shortenerApiRoutes,
  shortenerRedirectRoutes
} from "./modules/shortener/shortener.routes";

const app = Fastify({ logger: true });

async function main() {
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(shortenerApiRoutes, { prefix: "/api/links" });
  await app.register(shortenerRedirectRoutes);

  return app;
}

export default main;
