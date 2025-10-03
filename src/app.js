import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import config from "./config/env.js";
import { isAppError } from "./utils/AppError.js";

const app = express();

app.use(cors());
app.use(express.json());

/**
 * Lightweight probe for load balancers and uptime monitors.
 */
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", routes);

// Centralized error handler that keeps responses consistent.
app.use((error, _req, res, _next) => {
  const status = error.status ?? 500;
  const known = isAppError(error);
  const response = {
    message: known ? error.message : "Internal server error",
  };

  if (known && error.details) {
    response.details = error.details;
  }

  if (config.nodeEnv !== "production" && error.stack) {
    response.stack = error.stack;
  }

  res.status(status).json(response);
});

export default app;
