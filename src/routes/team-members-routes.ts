import { TeamMembersController } from "../controllers/team-members-controller.js";
import { Router } from "express";
import { ensureAuthenticated } from "../middlewares/ensure-authenticated.js";
import { verifyUserAuthorization } from "../middlewares/verifyUserAuthorization.js";
const teamMembersRoutes = Router();
const teamMembersController = new TeamMembersController();

//teamMembersRoutes.use();

teamMembersRoutes.post(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["admin"]),
  teamMembersController.create,
);
teamMembersRoutes.get("/", teamMembersController.index);
teamMembersRoutes.patch("/", teamMembersController.edit);
teamMembersRoutes.delete(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["admin"]),
  teamMembersController.delete,
);

export { teamMembersRoutes };
