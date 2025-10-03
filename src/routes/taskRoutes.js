import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { validateBody } from "../middlewares/validationMiddleware.js";
import { createTask, listTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js";
import { createTaskSchema, updateTaskSchema } from "../validators/taskSchemas.js";

const router = Router();

// Protegemos todas las rutas de tareas con autenticación y validamos la entrada según corresponda.
router.use(authenticate);
router.post("/", validateBody(createTaskSchema), createTask);
router.get("/", listTasks);
router.get("/:id", getTask);
router.put("/:id", validateBody(updateTaskSchema), updateTask);
router.delete("/:id", deleteTask);

export default router;
