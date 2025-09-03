import request from "supertest";
import app from "../src/app";
import { __resetFakeDB } from "../src/__mocks__/@supabase/supabase-js";

let paiementId: string;

beforeEach(() => {
  __resetFakeDB();
});

describe("Paiements API CRUD", () => {
  it("should create a new paiement", async () => {
    const res = await request(app)
      .post("/api/v1/paiements")
      .send({ user_id: "user-1", amount: 50, status: "pending" });

    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty("id");
    paiementId = res.body.data.id;
  });

  it("should get the paiement by id", async () => {
    const createRes = await request(app)
      .post("/api/v1/paiements")
      .send({ user_id: "user-1", amount: 100, status: "paid" });

    paiementId = createRes.body.data.id;

    const res = await request(app).get(`/api/v1/paiements/${paiementId}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("status", "paid");
  });

  it("should update the paiement", async () => {
    const createRes = await request(app)
      .post("/api/v1/paiements")
      .send({ user_id: "user-1", amount: 20, status: "pending" });

    paiementId = createRes.body.data.id;

    const res = await request(app)
      .put(`/api/v1/paiements/${paiementId}`)
      .send({ status: "paid" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("status", "paid");
  });

  it("should delete the paiement", async () => {
    const createRes = await request(app)
      .post("/api/v1/paiements")
      .send({ user_id: "user-1", amount: 75, status: "pending" });

    paiementId = createRes.body.data.id;

    const res = await request(app).delete(`/api/v1/paiements/${paiementId}`);
    expect(res.status).toBe(204);
  });
});
