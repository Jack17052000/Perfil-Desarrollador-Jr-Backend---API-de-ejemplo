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
  {
    name: "Carlos QA",
    email: "carlos.qa@example.com",
    password: "CarlosQa123",
    role: "user",
  },
  {
    name: "Beatriz Tester",
    email: "beatriz.tester@example.com",
    password: "BeatrizTest123",
    role: "user",
  },
  {
    name: "Sofia Support",
    email: "sofia.support@example.com",
    password: "SofiaSupp123",
    role: "admin",
  },
];

/**
 * Inserts demo users keeping idempotency guarantees across runs.
 */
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
        console.log(`User created: ${user.email}`);
      } else {
        console.log(`User already exists: ${user.email}`);
      }
    }

    console.log("User seed completed.");
    process.exit(0);
  } catch (error) {
    console.error("Error executing user seed:", error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

run();
