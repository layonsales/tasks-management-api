import { Router } from "express";
import { userRoute } from "./users-routes.js";
import { tasksRoute } from "./tasks-routes.js";
import { sessionRoutes } from "./session-routes.js";
import { teamsRoutes } from "./teams-routes.js";
import { teamMembersRoutes } from "./team-members-routes.js";

const routes = Router();
routes.use("/tasks", tasksRoute);
routes.use("/users", userRoute);
routes.use("/session", sessionRoutes);
routes.use("/teams", teamsRoutes);
routes.use("/team-members", teamMembersRoutes);

export { routes };
