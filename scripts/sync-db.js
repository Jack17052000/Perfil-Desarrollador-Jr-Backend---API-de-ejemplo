import "dotenv/config";
import { sequelize } from "../src/config/database.js";
import "../src/models/index.js";

(async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("Base de datos sincronizada");
    process.exit(0);
  } catch (error) {
    console.error("Error al sincronizar la base de datos:", error.message);
    process.exit(1);
  }
})();
