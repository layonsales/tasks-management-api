import { Request, Response } from "express";
import z from "zod";
import { PrismaClient } from "../generated/prisma/client.js";

const prisma = new PrismaClient();

class TeamMembersController {
  edit(request: Request, response: Response) {
    return response
      .status(200)
      .json({ message: "team members controller working" });
  }

  async index(request: Request, response: Response) {
    const bodySchema = z.object({
      team_id: z.uuid(),
    });

    const { team_id } = bodySchema.parse(request.body);

    const teamMembers = await prisma.teamMembers.findMany({
      where: { team_id },
    });

    response.json({ message: "Members of each team", teamMembers });
  }

  async create(request: Request, response: Response) {
    const bodySchema = z.object({
      user_id: z.uuid(),
      team_id: z.uuid(),
    });

    const { user_id, team_id } = bodySchema.parse(request.body);

    const userExist = await prisma.teamMembers.findFirst({
      where: {
        user_id,
      },
    });

    if (!userExist) {
      await prisma.teamMembers.create({
        data: {
          user_id,
          team_id,
        },
      });
    }

    return response.status(201).json({ message: "User added to the team" });
  }

  async delete(request: Request, response: Response) {
    const bodySchema = z.object({
      user_id: z.uuid(),
      team_id: z.uuid(),
    });

    const { user_id, team_id } = bodySchema.parse(request.body);

    await prisma.teamMembers.deleteMany({
      where: { user_id, team_id },
    });

    response.json({ message: "user removed" });
  }
}

export { TeamMembersController };
