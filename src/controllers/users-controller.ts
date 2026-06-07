import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { hash } from "bcrypt";
import { PrismaClient, UserRole } from "../generated/prisma/client.js";
import { AppError } from "../utils/AppError.js";

const prisma = new PrismaClient();

class UsersController {
  async create(request: Request, response: Response, next: NextFunction) {
    const bodySchema = z.object({
      user: z.string().min(2).trim(),
      email: z.email(),
      role: z.string().trim().min(5),
      password: z.string().min(6).trim(),
    });

    const { user, email, password } = bodySchema.parse(request.body);
    const role = request.body.role as UserRole;

    const hashedPassword = await hash(password, 8);

    if (!Object.values(UserRole).includes(role as UserRole)) {
      throw new AppError(404, "Invalid Role");
    }

    const createdUser = await prisma.user.create({
      data: {
        name: user,
        email: email,
        role: role,
        password: hashedPassword,
      },
    });

    const { password: _, ...userWithoutPassword } = createdUser;

    return response.status(201).json(userWithoutPassword);
  }

  async index(request: Request, response: Response, next: NextFunction) {
    const user = await prisma.user.findMany();

    response.status(201).json({ user });
  }

  async delete(request: Request, response: Response) {
    const bodySchema = z.object({
      user_id: z.uuid(),
    });

    const { user_id } = bodySchema.parse(request.body);

    await prisma.user.delete({
      where: { id: user_id },
    });

    response.status(200).json({ message: "user deleted" });
  }
}

export { UsersController };
