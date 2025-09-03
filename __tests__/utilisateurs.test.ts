import request from "supertest";
import app from "../src/app";
import { __resetFakeDB } from "../src/__mocks__/@supabase/supabase-js";

let token: string;
let userId: string;

beforeEach(() => {
  __resetFakeDB();
});

describe("Utilisateurs API CRUD", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/v1/utilisateurs/register")
      .send({
        email: "test@example.com",
        password: "password123",
        prenom: "Jean",
        nom: "Dupont",
      });

    expect(res.status).toBe(201);
    expect(res.body.data.user).toHaveProperty("id");
    userId = res.body.data.user.id;
  });

  it("should login and return a JWT", async () => {
    await request(app).post("/api/v1/utilisateurs/register").send({
      email: "test@example.com",
      password: "password123",
      prenom: "Jean",
      nom: "Dupont",
    });

    const res = await request(app)
      .post("/api/v1/utilisateurs/login")
      .send({ email: "test@example.com", password: "password123" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("token");
    token = res.body.data.token;
    userId = res.body.data.user.id;
  });

  it("should get the user by id", async () => {
    await request(app).post("/api/v1/utilisateurs/register").send({
      email: "test2@example.com",
      password: "password123",
      prenom: "Jean",
      nom: "Dupont",
    });
    const loginRes = await request(app)
      .post("/api/v1/utilisateurs/login")
      .send({ email: "test2@example.com", password: "password123" });

    token = loginRes.body.data.token;
    userId = loginRes.body.data.user.id;

    const res = await request(app)
      .get(`/api/v1/utilisateurs/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("email", "test2@example.com");
  });

  it("should update the user", async () => {
    await request(app).post("/api/v1/utilisateurs/register").send({
      email: "test3@example.com",
      password: "password123",
      prenom: "Jean",
      nom: "Dupont",
    });
    const loginRes = await request(app)
      .post("/api/v1/utilisateurs/login")
      .send({ email: "test3@example.com", password: "password123" });

    token = loginRes.body.data.token;
    userId = loginRes.body.data.user.id;

    const res = await request(app)
      .put(`/api/v1/utilisateurs/${userId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ prenom: "JeanUpdated" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("prenom", "JeanUpdated");
  });

  it("should delete the user", async () => {
    await request(app).post("/api/v1/utilisateurs/register").send({
      email: "test4@example.com",
      password: "password123",
      prenom: "Jean",
      nom: "Dupont",
    });
    const loginRes = await request(app)
      .post("/api/v1/utilisateurs/login")
      .send({ email: "test4@example.com", password: "password123" });

    token = loginRes.body.data.token;
    userId = loginRes.body.data.user.id;

    const res = await request(app)
      .delete(`/api/v1/utilisateurs/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(204);
  });
});
