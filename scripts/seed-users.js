import "dotenv/config";
import { sequelize } from "../src/config/database.js";
import { User } from "../src/models/User.js";
import "../src/models/index.js";

const seedUsers = [
  {
    name: "Ana Backend",
    email: "ana.backend@example.com",
    password: "AnaPass123",
    role: "user",
  },
  {
    name: "Luis Dev",
    email: "luis.dev@example.com",
    password: "LuisPass123",
    role: "user",
  },
  {
    name: "Admin Test",
    email: "admin.test@example.com",
    password: "AdminPass123",
    role: "admin",
  },
];

async function run() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    for (const userData of seedUsers) {
      const [user, created] = await User.findOrCreate({
        where: { email: userData.email },
        defaults: userData,
      });
      if (created) {
        console.log(`Usuario creado: ${user.email}`);
      } else {
        console.log(`Usuario ya existe: ${user.email}`);
      }
    }

    console.log("Seed de usuarios completado.");
    process.exit(0);
  } catch (error) {
    console.error("Error ejecutando seed de usuarios:", error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

run();
