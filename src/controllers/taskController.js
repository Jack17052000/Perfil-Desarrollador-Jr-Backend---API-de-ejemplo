import { Task } from "../models/Task.js";

/**
 * Persists a task bound to the authenticated user.
 * @param {import("express").Request} req Express request.
 * @param {import("express").Response} res Express response.
 * @param {import("express").NextFunction} next Express next handler.
 */
export async function createTask(req, res, next) {
  try {
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      userId: req.user.id,
    });
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Lists all tasks owned by the authenticated user.
 */
export async function listTasks(req, res, next) {
  try {
    const tasks = await Task.findAll({ where: { userId: req.user.id } });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

/**
 * Fetches a single task by id when it belongs to the user.
 */
export async function getTask(req, res, next) {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Updates mutable fields for a task owned by the user.
 */
export async function updateTask(req, res, next) {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.status = req.body.status ?? task.status;
    await task.save();
    res.json(task);
  } catch (error) {
    next(error);
  }
}

/**
 * Permanently deletes a task when owned by the current user.
 */
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOne({ where: { id: req.params.id, userId: req.user.id } });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    await task.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
