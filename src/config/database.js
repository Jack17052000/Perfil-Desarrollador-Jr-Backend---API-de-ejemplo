import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL no está configurada. Revisa tu archivo .env.");
}

export const sequelize = new Sequelize(databaseUrl, {
  logging: false,
});

export async function connectDatabase() {
  try {
    await sequelize.authenticate();
    console.log("Conexión a la base de datos establecida correctamente.");
  } catch (error) {
    console.error("No se pudo conectar a la base de datos:", error.message);
    throw error;
  }
}
