import request from "supertest";
import app from "../src/app.js";

async function getAuthToken() {
  const registration = await request(app).post("/api/auth/register").send({
    name: "Task User",
    email: "task@example.com",
    password: "password123",
  });
  return registration.body.token;
}

describe("Task endpoints", () => {
  it("debería crear y listar tareas del usuario autenticado", async () => {
    const token = await getAuthToken();

    const createdTask = await request(app)
      .post("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Configurar entorno",
        description: "Instalar dependencias y configurar base de datos",
      })
      .expect(201);

    expect(createdTask.body).toMatchObject({
      title: "Configurar entorno",
      status: "pending",
    });

    const listResponse = await request(app)
      .get("/api/tasks")
      .set("Authorization", `Bearer ${token}`)
      .expect(200);

    expect(listResponse.body).toHaveLength(1);
    expect(listResponse.body[0].title).toBe("Configurar entorno");
  });

  it("debería impedir acceso sin token", async () => {
    await request(app).get("/api/tasks").expect(401);
  });
});
