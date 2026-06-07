import { Router } from "express";
import { UsersController } from "../controllers/users-controller.js";
import { ensureAuthenticated } from "../middlewares/ensure-authenticated.js";
import { verifyUserAuthorization } from "../middlewares/verifyUserAuthorization.js";

const usersController = new UsersController();
const userRoute = Router();

userRoute.post("/", usersController.create);
userRoute.get("/", usersController.index);
userRoute.delete(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["admin"]),
  usersController.delete,
);

export { userRoute };
