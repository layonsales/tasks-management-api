import { SessionController } from "../controllers/session-controller.js";
import { Router } from "express";

const sessionRoutes = Router();
const sessionController = new SessionController();

sessionRoutes.post("/", sessionController.create);

export { sessionRoutes };
