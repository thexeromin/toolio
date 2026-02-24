import "dotenv/config";

import main from "./app";

const start = async () => {
  try {
    const server = await main();

    const address = await server.listen({
      port: Number(process.env.PORT) || 8000,
      host: "0.0.0.0"
    });

    server.log.info(`Server listening at ${address}`);
  } catch (err) {
    console.error("Error starting server:", err);
    process.exit(1);
  }
};

start();
