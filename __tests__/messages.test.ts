import request from "supertest";
import app from "../src/app";
import { __resetFakeDB } from "../src/__mocks__/@supabase/supabase-js";

let messageId: string;

beforeEach(() => {
  __resetFakeDB();
});

describe("Messages API CRUD", () => {
  it("should create a new message", async () => {
    const res = await request(app)
      .post("/api/v1/messages")
      .send({ sender_id: "user-1", receiver_id: "user-2", content: "Hello!" });

    expect(res.status).toBe(201);
    expect(res.body.data).toHaveProperty("id");
    messageId = res.body.data.id;
  });

  it("should get the message by id", async () => {
    const createRes = await request(app)
      .post("/api/v1/messages")
      .send({ sender_id: "user-1", receiver_id: "user-2", content: "Salut !" });

    messageId = createRes.body.data.id;

    const res = await request(app).get(`/api/v1/messages/${messageId}`);

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("content", "Salut !");
  });

  it("should update the message", async () => {
    const createRes = await request(app)
      .post("/api/v1/messages")
      .send({ sender_id: "user-1", receiver_id: "user-2", content: "Ancien message" });

    messageId = createRes.body.data.id;

    const res = await request(app)
      .put(`/api/v1/messages/${messageId}`)
      .send({ content: "Message mis à jour" });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveProperty("content", "Message mis à jour");
  });

  it("should delete the message", async () => {
    const createRes = await request(app)
      .post("/api/v1/messages")
      .send({ sender_id: "user-1", receiver_id: "user-2", content: "À supprimer" });

    messageId = createRes.body.data.id;

    const res = await request(app).delete(`/api/v1/messages/${messageId}`);
    expect(res.status).toBe(204);
  });
});
