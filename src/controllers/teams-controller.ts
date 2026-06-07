import { Request, Response } from "express";
import z, { uuid } from "zod";
import { PrismaClient } from "../generated/prisma/client.js";

const prisma = new PrismaClient();

class TeamsController {
  async create(request: Request, response: Response) {
    const bodySchema = z.object({
      name: z.string().trim(),
      description: z.string().trim(),
    });

    const { name, description } = bodySchema.parse(request.body);

    const teamExist = await prisma.teams.findFirst({
      where: {
        name,
      },
    });

    const team = await prisma.teams.create({
      data: {
        name,
        description,
      },
    });

    return response.status(201).json(team);
  }

  async index(request: Request, response: Response) {
    const teams = await prisma.teams.findMany();

    return response.status(200).json(teams);
  }

  async edit(request: Request, response: Response) {
    const schemaBody = z.object({
      id: z.uuid(),
      team_name: z.string().min(3).trim(),
      team_description: z.string().trim(),
    });

    const { id, team_name, team_description } = schemaBody.parse(request.body);

    await prisma.teams.update({
      where: { id },
      data: {
        name: team_name,
        description: team_description,
      },
    });

    response.json({ message: "team updated" });
  }

  async delete(request: Request, response: Response) {
    const schemaBody = z.object({
      id: uuid(),
    });

    const { id } = schemaBody.parse(request.body);

    await prisma.teams.delete({
      where: { id },
    });

    response.json({ message: "Team deleted" });
  }
}

export { TeamsController };
