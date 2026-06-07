import request from "supertest";
import { app } from "../app.js";

describe("Session Controller", () => {
  it("should authenticate and get access token", async () => {
    const createUserResponse = await request(app).post("/users").send({
      user: "new-user-test",
      email: "newTestEmail@test.com",
      role: "admin",
      password: "9149127382792738291",
    });

    const response = await request(app).post("/session").send({
      email: "newTestEmail@test.com",
      password: "9149127382792738291",
    });

    expect(response.status).toBe(201);
    expect(response.body.token).toEqual(expect.any(String));
  });
});
