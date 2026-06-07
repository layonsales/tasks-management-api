import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "../generated/prisma/client.js";
import { AppError } from "../utils/AppError.js";

const prisma = new PrismaClient();

async function teamsHandling(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const { name } = request.body;

  const teamExist = await prisma.teams.findFirst({
    where: {
      name,
    },
  });

  if (teamExist) {
    throw new AppError(403, "TEAM ALREADY EXISTS");
  }

  return next();
}

export { teamsHandling };
