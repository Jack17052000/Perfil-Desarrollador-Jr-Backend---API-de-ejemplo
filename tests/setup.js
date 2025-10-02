process.env.NODE_ENV = "test";
process.env.JWT_SECRET = process.env.JWT_SECRET || "testsecret";
process.env.DATABASE_URL = process.env.DATABASE_URL || "sqlite::memory:";

const { sequelize } = await import("../src/config/database.js");
await import("../src/models/index.js");

beforeEach(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});
