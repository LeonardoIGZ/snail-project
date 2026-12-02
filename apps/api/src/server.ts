import { createApp } from "./app";
import { loadConfig } from "./config";
import { createLogger } from "./logger";

function bootstrap() {
  const config = loadConfig();
  const logger = createLogger(config);

  createApp({ config, logger }).listen(config.PORT, () => {
    logger.info({ port: config.PORT }, "API listening");
  });
}

try {
  bootstrap();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
