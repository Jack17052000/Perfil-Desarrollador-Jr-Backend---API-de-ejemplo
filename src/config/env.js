import dotenv from "dotenv";

const DOTENV_LOADED = dotenv.config({ path: process.env.ENV_FILE });

if (DOTENV_LOADED.error && process.env.DEBUG_ENV === "true") {
  console.warn("Could not load .env file:", DOTENV_LOADED.error.message);
}

const config = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number.parseInt(process.env.PORT ?? "3000", 10),
  jwtSecret: process.env.JWT_SECRET ?? "cambia_est_secret_jwt",
  jwtExpiration: process.env.JWT_EXPIRATION ?? "1h",
  databaseUrl: process.env.DATABASE_URL ?? process.env.DOCKER_DATABASE_URL,
  logLevel: process.env.LOG_LEVEL ?? "info",
};

if (!config.databaseUrl) {
  throw new Error("Missing DATABASE_URL. Define it in the environment or .env file.");
}

if (!config.jwtSecret) {
  throw new Error("Missing JWT_SECRET. Define it in the environment or .env file.");
}

/**
 * Global environment settings consumed across the API.
 */
export default Object.freeze(config);

/**
 * Semantic helper to evaluate if runtime is production like.
 * @returns {boolean} True when NODE_ENV indicates production.
 */
export function isProduction() {
  return config.nodeEnv === "production";
}
