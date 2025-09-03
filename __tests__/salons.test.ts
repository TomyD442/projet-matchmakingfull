import request from "supertest";
import app from "../src/app";
import { __resetFakeDB } from "../src/__mocks__/@supabase/supabase-js";

let salonId: string;

beforeEach(() => {
  __resetFakeDB();
});

describe("Salons API CRUD", () => {
  it("should create a new salon", async () => {
    const res = await request(app)
      .post("/api/v1/salons")
      .send({ name: "Salon Général", description: "Discussion libre" });

    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty("id");
    salonId = res.body.data.id;
  });

  it("should get the salon by id", async () => {
    const createRes = await request(app)
      .post("/api/v1/salons")
      .send({ name: "Salon Test", description: "Pour les tests" });

    salonId = createRes.body.data.id;

    const res = await request(app).get(`/api/v1/salons/${salonId}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("name", "Salon Test");
  });

  it("should update the salon", async () => {
    const createRes = await request(app)
      .post("/api/v1/salons")
      .send({ name: "Ancien nom", description: "Desc" });

    salonId = createRes.body.data.id;

    const res = await request(app)
      .put(`/api/v1/salons/${salonId}`)
      .send({ name: "Nouveau nom" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("name", "Nouveau nom");
  });

  it("should delete the salon", async () => {
    const createRes = await request(app)
      .post("/api/v1/salons")
      .send({ name: "À supprimer", description: "Desc" });

    salonId = createRes.body.data.id;

    const res = await request(app).delete(`/api/v1/salons/${salonId}`);
    expect(res.status).toBe(204);
  });
});
