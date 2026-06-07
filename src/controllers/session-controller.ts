import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/client.js";
import z from "zod";
import { AppError } from "../utils/AppError.js";
import { compare } from "bcrypt";
import Jwt from "jsonwebtoken";
import { authConfig } from "../configs/auth.js";

const prisma = new PrismaClient();

class SessionController {
  async create(request: Request, response: Response) {
    const bodySchema = z.object({
      email: z.email(),
      password: z.string().min(6).trim(),
    });

    const { email, password } = bodySchema.parse(request.body);

    const user = await prisma.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new AppError(404, "Invalid email or password");
    }

    const matchedPassword = await compare(password, user.password);

    if (!matchedPassword) {
      throw new AppError(404, "Invalid email or password");
    }

    const { secret, expiresIn } = authConfig.jwt;

    const token = Jwt.sign({ userRole: user.role }, secret, {
      subject: user.id,
      expiresIn,
    });

    const { password: hashedPassword, ...userWithOutPassword } = user;

    return response.status(201).json({ token, userWithOutPassword });
  }
}

export { SessionController };
