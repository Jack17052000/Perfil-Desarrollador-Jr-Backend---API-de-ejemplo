import jwt from "jsonwebtoken";
import config from "../config/env.js";
import { User } from "../models/User.js";
import { AppError } from "../utils/AppError.js";

function signToken(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiration,
    issuer: "jr-backend-profile",
  });
}

/**
 * Registers a user, guarding against duplicates, and returns auth artifacts.
 */
export async function registerUser({ name, email, password, role = "user" }) {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const user = await User.create({ name, email, password, role });
  const token = signToken(user);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  };
}

/**
 * Validates credentials and returns tokens plus public user data.
 */
export async function loginUser({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isValid = await user.validatePassword(password);
  if (!isValid) {
    throw new AppError("Invalid credentials", 401);
  }

  const token = signToken(user);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  };
}
