import request from "supertest";
import pino from "pino";
import { describe, expect, it } from "vitest";
import { createApp } from "./app";
import { loadConfig } from "./config";

describe("GET /health", () => {
  it("200 OK responses", async () => {
    const response = await request(
      createApp({
        config: loadConfig({
          DATABASE_URL: "postgres://user:pass@localhost:5433/db",
          NODE_ENV: "test",
        }),
        logger: pino({ level: "silent" }),
      }),
    ).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("Valid x-request-id header in request", async () => {
    const response = await request(
      createApp({
        config: loadConfig({
          DATABASE_URL: "postgres://user:pass@localhost:5433/db",
          NODE_ENV: "test",
        }),
        logger: pino({ level: "silent" }),
      }),
    )
      .get("/health")
      .set("x-request-id", "abc-123");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
    expect(response.headers["x-request-id"]).toEqual("abc-123");
  });

  it("Invalid x-request-id brings a different id", async () => {
    const response = await request(
      createApp({
        config: loadConfig({
          DATABASE_URL: "postgres://user:pass@localhost:5433/db",
          NODE_ENV: "test",
        }),
        logger: pino({ level: "silent" }),
      }),
    )
      .get("/health")
      .set("x-request-id", " abc/n123 ");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
    expect(response.headers["x-request-id"]).not.toBe(" abc/n123 ");
  });
});
