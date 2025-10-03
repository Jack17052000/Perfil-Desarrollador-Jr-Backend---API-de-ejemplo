import { Router } from "express";
import authRoutes from "./authRoutes.js";
import taskRoutes from "./taskRoutes.js";

/**
 * Mounts feature route modules under the /api namespace.
 */
const router = Router();

router.use("/auth", authRoutes);
router.use("/tasks", taskRoutes);

export default router;
