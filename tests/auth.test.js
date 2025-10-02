import request from "supertest";
import app from "../src/app.js";

describe("Auth endpoints", () => {
  it("debería registrar un usuario y devolver token", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      })
      .expect(201);

    expect(response.body).toHaveProperty("user");
    expect(response.body.user).toMatchObject({
      name: "Test User",
      email: "test@example.com",
      role: "user",
    });
    expect(response.body).toHaveProperty("token");
  });

  it("debería iniciar sesión y devolver token", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "test@example.com",
        password: "password123",
      })
      .expect(200);

    expect(response.body).toHaveProperty("token");
    expect(response.body.user.email).toBe("test@example.com");
  });
});
