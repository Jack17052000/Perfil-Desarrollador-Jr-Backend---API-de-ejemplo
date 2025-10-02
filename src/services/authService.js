import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

function signToken(user) {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
  };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
}

export async function registerUser({ name, email, password, role = "user" }) {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    const error = new Error("El email ya está registrado");
    error.status = 409;
    throw error;
  }

  const user = await User.create({ name, email, password, role });
  const token = signToken(user);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  };
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    const error = new Error("Credenciales inválidas");
    error.status = 401;
    throw error;
  }

  const isValid = await user.validatePassword(password);
  if (!isValid) {
    const error = new Error("Credenciales inválidas");
    error.status = 401;
    throw error;
  }

  const token = signToken(user);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  };
}
