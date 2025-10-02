import { Router } from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { createTask, listTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js";

const router = Router();

router.use(authenticate);
router.post("/", createTask);
router.get("/", listTasks);
router.get("/:id", getTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
