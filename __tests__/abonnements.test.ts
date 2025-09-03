import request from "supertest";
import app from "../src/index";

let token: string;
let abonnementId: string;

beforeAll(async () => {
  // Créer un utilisateur de test
  await request(app).post("/api/v1/utilisateurs/register").send({
    email: "test-abonnement@example.com",
    password: "password123",
    nom: "Test",
    prenom: "User",
  });

  // Login pour récupérer le token
  const loginRes = await request(app).post("/api/v1/utilisateurs/login").send({
    email: "test-abonnement@example.com",
    password: "password123",
  });

  token = loginRes.body.token;
});

describe("Abonnements API CRUD", () => {
  it("should create a new abonnement", async () => {
    const res = await request(app)
      .post("/api/v1/abonnements")
      .set("Authorization", `Bearer ${token}`)
      .send({ user_id: "user-123", plan: "premium" });

    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty("id");
    abonnementId = res.body.data.id;
  });

  it("should get the abonnement by id", async () => {
    const res = await request(app)
      .get(`/api/v1/abonnements/${abonnementId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("plan", "premium");
  });

  it("should update the abonnement", async () => {
    const res = await request(app)
      .put(`/api/v1/abonnements/${abonnementId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ plan: "standard" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("plan", "standard");
  });

  it("should delete the abonnement", async () => {
    const res = await request(app)
      .delete(`/api/v1/abonnements/${abonnementId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);
  });
});
