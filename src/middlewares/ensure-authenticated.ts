import { Request, Response, NextFunction } from "express";
import { authConfig } from "../configs/auth.js";
import { AppError } from "../utils/AppError.js";
import Jwt from "jsonwebtoken";

interface TokenPayload extends Jwt.JwtPayload {
  userRole: string;
}

function ensureAuthenticated(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new AppError(401, "JWT token not found");
    }

    // Bearer 3434343ajfksfjkjdkm
    //ignorando o Bearer e pegando o resto
    const [, token] = authHeader.split(" ");

    const { userRole, sub } = Jwt.verify(
      token,
      authConfig.jwt.secret,
    ) as TokenPayload;

    // inserindo usuario dentro da requisição para recuperar os dados do usuário
    request.user = {
      id: String(sub),
      role: userRole,
    };

    return next();
  } catch (error) {
    console.log(error);
    throw new AppError(401, "Invalid JWT token");
  }
}

export { ensureAuthenticated };
