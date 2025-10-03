import * as authService from "../services/authService.js";

/**
 * Registers a new user and returns a signed token.
 * @param {import("express").Request} req Express request object.
 * @param {import("express").Response} res Express response object.
 * @param {import("express").NextFunction} next Next middleware.
 */
export async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    const result = await authService.registerUser({ name, email, password, role });
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

/**
 * Authenticates a user based on credentials and returns a signed token.
 * @param {import("express").Request} req Express request object.
 * @param {import("express").Response} res Express response object.
 * @param {import("express").NextFunction} next Next middleware.
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser({ email, password });
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
