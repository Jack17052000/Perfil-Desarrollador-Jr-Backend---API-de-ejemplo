import app from "./app.js";
import { connectDatabase, sequelize } from "./config/database.js";
import "./models/index.js";

const port = process.env.PORT || 3000;

async function start() {
  try {
    await connectDatabase();
    await sequelize.sync();
    app.listen(port, () => {
      console.log(`Servidor escuchando en el puerto ${port}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar el servidor:", error.message);
    process.exit(1);
  }
}

start();
