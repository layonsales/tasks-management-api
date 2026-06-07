import { Router } from "express";
import { TasksController } from "../controllers/tasks-controller.js";
import { ensureAuthenticated } from "../middlewares/ensure-authenticated.js";
import { verifyUserAuthorization } from "../middlewares/verifyUserAuthorization.js";

const tasksController = new TasksController();
const tasksRoute = Router();

tasksRoute.use(ensureAuthenticated);
tasksRoute.post(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["admin"]),
  tasksController.create,
);
tasksRoute.get("/", tasksController.index);
tasksRoute.get("/status", tasksController.showTaskByStatus);
tasksRoute.get("/priority", tasksController.showTaskByPriority);
tasksRoute.get("/taskHistory", tasksController.taskHistory);
tasksRoute.patch("/:id", tasksController.edit);
tasksRoute.patch(
  "/adminEditTask/:id",
  verifyUserAuthorization(["admin"]),
  tasksController.adminEditTask,
);
tasksRoute.patch(
  "/",
  verifyUserAuthorization(["admin"]),
  tasksController.assignTask,
);
tasksRoute.delete(
  "/",
  verifyUserAuthorization(["admin"]),
  tasksController.delete,
);

export { tasksRoute };
