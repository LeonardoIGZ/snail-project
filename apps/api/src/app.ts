import express from "express";
import { randomUUID } from "node:crypto";
import { pinoHttp } from "pino-http";

import type { Logger } from "pino";
import type { Config } from "./config";
import type { HealthResponse } from "@snail-project/contracts";

const REQUEST_ID_PATTERN = /^[\w-]{1,100}$/;
export interface AppDependencies {
  config: Config;
  logger: Logger;
}

export function createApp({ logger }: AppDependencies) {
  const app = express();

  app.use(
    pinoHttp({
      logger,
      genReqId: (req, res) => {
        const incoming = req.headers["x-request-id"];
        const id =
          typeof incoming === "string" && REQUEST_ID_PATTERN.test(incoming)
            ? incoming
            : randomUUID();
        res.setHeader("x-request-id", id);
        return id;
      },
      customLogLevel: (_req, res, error) => {
        if (error || res.statusCode >= 500) return "error";
        if (res.statusCode >= 400) return "warn";
        return "info";
      },
    }),
  );

  // body parsing
  app.use(express.json());

  // rutas
  app.get("/health", (_req, res) => {
    const body: HealthResponse = { status: "ok" };
    res.json(body);
  });

  return app;
}
