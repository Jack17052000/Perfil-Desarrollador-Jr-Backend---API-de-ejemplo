import { Sequelize } from "sequelize";
import config from "./env.js";
import { AppError } from "../utils/AppError.js";

export const sequelize = new Sequelize(config.databaseUrl, {
  logging: config.nodeEnv === "development" ? console.log : false,
});

/**
 * Tests the connection to the database server and surfaces a consistent error when it fails.
 * @returns {Promise<void>} Resolves when authentication succeeds.
 * @throws {AppError} When the database is unreachable or credentials are invalid.
 */
export async function connectDatabase() {
  try {
    await sequelize.authenticate();
    if (config.nodeEnv !== "test") {
      console.info("Database connection established");
    }
  } catch (error) {
    const wrappedError = new AppError("Unable to connect to the database", 503, {
      original: error.message,
    });
    throw wrappedError;
  }
}
