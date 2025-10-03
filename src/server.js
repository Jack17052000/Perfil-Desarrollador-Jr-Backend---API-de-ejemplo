import app from "./app.js";
import config from "./config/env.js";
import { connectDatabase, sequelize } from "./config/database.js";
import "./models/index.js";

const port = config.port;

/**
 * Bootstraps the HTTP server after the ORM is ready.
 */
async function start() {
  try {
    await connectDatabase();
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`HTTP server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Startup failed:", error);
    process.exit(1);
  }
}

start();
