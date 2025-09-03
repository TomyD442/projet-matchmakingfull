import request from "supertest";
import app from "../src/index";

export async function setupTestUser() {
  const email = `test-${Date.now()}@example.com`;

  // Register
  await request(app).post("/api/v1/utilisateurs/register").send({
    email,
    password: "password123",
    nom: "Test",
    prenom: "User",
  });

  // Login
  const loginRes = await request(app).post("/api/v1/utilisateurs/login").send({
    email,
    password: "password123",
  });

  const token = loginRes.body.token;
  const userId = loginRes.body.user.id;

  return { token, userId };
}
