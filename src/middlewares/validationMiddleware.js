import { AppError } from "../utils/AppError.js";

/**
 * Construye un middleware que valida el cuerpo de la petición con un esquema de Zod.
 * @param {import("zod").ZodSchema} schema Esquema de validación.
 * @returns {import("express").RequestHandler} Middleware que valida y normaliza `req.body`.
 */
export function validateBody(schema) {
  return (req, _res, next) => {
    const parseResult = schema.safeParse(req.body);

    if (!parseResult.success) {
      const formatted = parseResult.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
      return next(new AppError("Datos de entrada inválidos", 400, { issues: formatted }));
    }

    req.body = parseResult.data;
    return next();
  };
}
