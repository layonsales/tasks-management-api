import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

function verifyUserAuthorization(role: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {
    if (!request.user) {
      throw new AppError(401, "Unauthorized");
    }

    if (!role.includes(request.user.role)) {
      throw new AppError(401, "Unauthorized user");
    }

    return next();
  };
}

export { verifyUserAuthorization };
