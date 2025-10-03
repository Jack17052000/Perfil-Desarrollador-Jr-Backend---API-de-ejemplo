import { User } from "./User.js";
import { Task } from "./Task.js";

/**
 * Declares ORM associations between main domain entities.
 */
User.hasMany(Task, { foreignKey: "userId", as: "tasks" });
Task.belongsTo(User, { foreignKey: "userId", as: "owner" });

export { User, Task };
