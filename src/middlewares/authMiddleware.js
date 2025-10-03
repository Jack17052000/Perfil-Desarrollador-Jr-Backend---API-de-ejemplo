import jwt from "jsonwebtoken";
import config from "../config/env.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/AppError.js";

/**
 * Ensures the request carries a valid JWT and attaches the user metadata.
 * @param {import("express").Request} req Express request object.
 * @param {import("express").Response} res Express response object.
 * @param {import("express").NextFunction} next Next middleware callback.
 */
export async function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Authentication token is missing", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findByPk(decoded.sub);

    if (!user) {
      return next(new AppError("User associated to token was not found", 401));
    }

    req.user = { id: user.id, email: user.email, role: user.role };
    return next();
  } catch (error) {
    return next(new AppError("Invalid authentication token", 401, { reason: error.message }));
  }
}
