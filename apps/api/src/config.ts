import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

export type Config = z.infer<typeof envSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const result = envSchema.safeParse(env);
  //   console.log(result);

  // If the validation fails, log the error and throw an exception
  if (!result.success)
    throw new Error(`Invalid configuration values:\n ${z.prettifyError(result.error)}`);

  // console.log(result);
  return result.data;
}
