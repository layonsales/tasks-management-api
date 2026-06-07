import request from "supertest";
import Jwt from "jsonwebtoken";
import { app } from "../app.js";
import { authConfig } from "@/configs/auth.js";
import { PrismaClient } from "@/generated/prisma/client.js";

const prisma = new PrismaClient();

describe("Teams Controller", () => {
  let team_id: string;

  it("should create a new team", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .post("/teams")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Test team",
        description: "Test description",
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("id");
    expect(response.body.name).toBe("Test team");
    team_id = response.body.id;
  });

  it("should list team", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .get("/teams")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should update a team", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .patch("/teams")
      .set("Authorization", `Bearer ${token}`)
      .send({
        id: team_id,
        team_name: "update team",
        team_description: "update description",
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("team updated");
  });

  it("should delete a team", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .delete(`/teams`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        id: team_id,
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Team deleted");
  });
});
