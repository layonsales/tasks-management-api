import request from "supertest";
import Jwt from "jsonwebtoken";
import { app } from "../app.js";
import { authConfig } from "@/configs/auth.js";
import { PrismaClient } from "@/generated/prisma/client.js";

const prisma = new PrismaClient();

describe("Task Controller", () => {
  let test_task_id: string;
  let test_member_id: string;
  let test_team_id: string;

  let admin_id: string;
  let member_id: string;
  let admin_email: string;
  let member_email: string;

  afterAll(async () => {
    await prisma.user.deleteMany({
      where: {
        email: {
          in: [admin_email, member_email],
        },
      },
    });

    await prisma.teams.delete({
      where: { id: test_team_id },
    });
  });

  beforeAll(async () => {
    const admin = await prisma.user.create({
      data: {
        name: "Admin Test",
        email: "adminTest@email.com",
        password: "123456",
        role: "admin",
      },
    });

    const member = await prisma.user.create({
      data: {
        name: "Member Test",
        email: "memberTest@email.com",
        password: "123456",
        role: "member",
      },
    });

    admin_id = admin.id;
    admin_email = admin.email;
    member_id = member.id;
    member_email = member.email;
  });

  it("should create a new task", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test title",
        priority: "low",
        description: "Test description",
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("id");

    test_task_id = response.body.id;
  });

  it("should list task", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should list task by status", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .get("/tasks/status")
      .set("Authorization", `Bearer ${token}`)
      .send({
        taskStatus: "pending",
      });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should list tasks by priority", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .get("/tasks/priority")
      .set("Authorization", `Bearer ${token}`)
      .send({
        statusPriority: "low",
      });

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("should update task", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: admin_id,
    });

    const createTeamResponse = await request(app)
      .post("/teams")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Test team",
        description: "Test description",
      });

    const createUserResponse = await request(app)
      .post("/user")
      .set("Authorization", `Bearer ${token}`)
      .send({
        user: "new-user-test",
        email: "newTestEmail@.com",
        role: "admin",
        password: "9149127382792738291",
      });

    test_member_id = createUserResponse.body.id;

    test_team_id = createTeamResponse.body.id;

    await request(app)
      .patch(`/tasks`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        task_id: test_task_id,
        member_id,
        team_id: test_team_id,
      });

    const membertoken = Jwt.sign(
      { userRole: "member" },
      authConfig.jwt.secret,
      {
        subject: member_id,
      },
    );

    const response = await request(app)
      .patch(`/tasks/${test_task_id}`)
      .set("Authorization", `Bearer ${membertoken}`)
      .send({
        task_status: "completed",
      });

    expect(response.status).toBe(200);
    expect(response.body.status).toMatch("completed");
  });

  it("should update task by admin", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .patch(`/tasks/adminEditTask/${test_task_id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Title",
        description: "Test Description",
        status: "completed",
        priority: "low",
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("task updated");
  });

  it("should assign task", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .patch("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        task_id: test_task_id,
        member_id,
        team_id: test_team_id,
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Task assigned to user");
  });

  it("should list task History", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .get("/tasks/taskHistory")
      .set("Authorization", `Bearer ${token}`)
      .send({
        task_id: test_task_id,
      });

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("id");
  });

  it("should delete a task", async () => {
    const token = Jwt.sign({ userRole: "admin" }, authConfig.jwt.secret, {
      subject: "user-id-test",
    });

    const response = await request(app)
      .delete("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        task_id: test_task_id,
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe("Task deleted");
  });
});
