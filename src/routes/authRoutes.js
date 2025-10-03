import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import { validateBody } from "../middlewares/validationMiddleware.js";
import { registerSchema, loginSchema } from "../validators/authSchemas.js";

const router = Router();

// Rutas de autenticación con validación previa del cuerpo.
router.post("/register", validateBody(registerSchema), register);
router.post("/login", validateBody(loginSchema), login);

export default router;
