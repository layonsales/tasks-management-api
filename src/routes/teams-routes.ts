import { TeamsController } from "../controllers/teams-controller.js";
import { Router } from "express";
import { ensureAuthenticated } from "../middlewares/ensure-authenticated.js";
import { verifyUserAuthorization } from "../middlewares/verifyUserAuthorization.js";
import { teamsHandling } from "../middlewares/teams-handling.js";

const teamsRoutes = Router();
const teamsController = new TeamsController();

teamsRoutes.use(ensureAuthenticated, verifyUserAuthorization(["admin"]));

teamsRoutes.post("/", teamsHandling, teamsController.create);
teamsRoutes.get("/", teamsController.index);
teamsRoutes.patch("/", teamsController.edit);
teamsRoutes.delete("/", teamsController.delete);

export { teamsRoutes };
