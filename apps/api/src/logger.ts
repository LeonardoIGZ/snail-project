import pino, { type Logger } from "pino";
import type { Config } from "./config";

export function createLogger(config: Pick<Config, "NODE_ENV" | "LOG_LEVEL">): Logger {
  const isDevelopment = config.NODE_ENV === "development";

  return pino({
    level: config.LOG_LEVEL,
    redact: ["req.headers.authorization", "req.headers.cookie", 'res.headers["set-cookie"]'], // hides secrets in log
    ...(isDevelopment ? { transport: { target: "pino-pretty" } } : {}),
  });
}
