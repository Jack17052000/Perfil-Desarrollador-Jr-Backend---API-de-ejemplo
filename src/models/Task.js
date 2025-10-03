import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

/**
 * Task represents a unit of work owned by a specific user.
 */
export class Task extends Model {}

Task.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("pending", "in_progress", "done"),
      defaultValue: "pending",
    },
  },
  {
    sequelize,
    modelName: "Task",
    tableName: "tasks",
  }
);
