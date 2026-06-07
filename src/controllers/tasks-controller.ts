import { Request, Response, NextFunction } from "express";
import { uuid, z } from "zod";
import {
  PrismaClient,
  TasksPriority,
  TasksStatus,
} from "../generated/prisma/client.js";
import { AppError } from "../utils/AppError.js";

const prisma = new PrismaClient();

class TasksController {
  async create(request: Request, response: Response, next: NextFunction) {
    const bodySchema = z.object({
      title: z.string().trim(),
      priority: z.enum(TasksPriority).optional(),
      description: z.string(),
    });

    const { description, title, priority } = bodySchema.parse(request.body);

    const task = await prisma.tasks.create({
      data: {
        title: title,
        description: description,
        priority: priority,
      },
    });

    return response.status(201).json(task);
  }

  async index(request: Request, response: Response) {
    const tasks = await prisma.tasks.findMany();

    response.status(200).json(tasks);
  }

  async showTaskByStatus(request: Request, response: Response) {
    const bodySchema = z.object({
      taskStatus: z.enum(TasksStatus),
    });

    const { taskStatus } = bodySchema.parse(request.body);

    const task = await prisma.tasks.findMany({
      where: {
        status: taskStatus,
      },
    });

    response.status(200).json(task);
  }

  async showTaskByPriority(request: Request, response: Response) {
    const bodySchema = z.object({
      statusPriority: z.enum(TasksPriority),
    });

    const { statusPriority } = bodySchema.parse(request.body);

    const priority = await prisma.tasks.findMany({
      where: { priority: statusPriority },
    });

    response.status(200).json(priority);
  }

  async edit(request: Request, response: Response) {
    const paramSchema = z.object({
      id: z.uuid(),
    });

    const bodySchema = z.object({
      task_status: z.enum(TasksStatus),
    });

    const { id } = paramSchema.parse(request.params);
    const { task_status } = bodySchema.parse(request.body);
    const userId = request.user?.id;

    const task = await prisma.tasks.findUnique({
      where: {
        id,
      },
    });

    if (!task) {
      throw new AppError(404, "Task not found");
    }

    if (task.assigned_to !== userId) {
      throw new AppError(403, `Unauthorized USER`);
    }

    const updateTask = await prisma.$transaction(async (tx) => {
      const updated = await tx.tasks.update({
        where: { id },
        data: { status: task_status },
      });

      await tx.tasksHistory.create({
        data: {
          task_id: id,
          changed_by: userId!,
          oldStatus: task.status,
          newStatus: task_status,
        },
      });

      return updated;
    });

    response.status(200).json(updateTask);
  }

  async adminEditTask(request: Request, response: Response) {
    const paramsSchema = z.object({
      id: z.uuid(),
    });

    const bodySchema = z.object({
      title: z.string(),
      description: z.string(),
      status: z.enum(TasksStatus).optional(),
      priority: z.enum(TasksPriority).optional(),
    });

    const { title, description, status, priority } = bodySchema.parse(
      request.body,
    );
    const { id } = paramsSchema.parse(request.params);

    await prisma.tasks.update({
      where: { id },
      data: {
        title,
        description,
        status,
        priority,
      },
    });

    response.status(200).json({ message: "task updated" });
  }

  async assignTask(request: Request, response: Response) {
    const bodySchema = z.object({
      task_id: z.uuid(),
      member_id: z.uuid(),
      team_id: z.uuid(),
    });

    const { task_id, member_id, team_id } = bodySchema.parse(request.body);

    await prisma.tasks.update({
      where: { id: task_id },
      data: {
        assignedTo: {
          connect: {
            id: member_id,
          },
        },
        team: {
          connect: {
            id: team_id,
          },
        },
      },
    });

    response.status(200).json({ message: "Task assigned to user" });
  }

  async delete(request: Request, response: Response) {
    const bodySchema = z.object({
      task_id: z.uuid(),
    });

    const { task_id } = bodySchema.parse(request.body);

    await prisma.$transaction(async (tx) => {
      await tx.tasksHistory.deleteMany({
        where: {
          task_id,
        },
      });

      await tx.tasks.delete({
        where: {
          id: task_id,
        },
      });
    });

    // await prisma.tasks.delete({
    //   where: {
    //     id: task_id,
    //   },
    // });

    response.status(200).json({ message: "Task deleted" });
  }

  async taskHistory(request: Request, response: Response) {
    const bodySchema = z.object({
      task_id: z.uuid(),
    });

    const { task_id } = bodySchema.parse(request.body);

    const taskHistory = await prisma.tasksHistory.findFirst({
      where: { task_id },
    });
    response.status(200).json(taskHistory);
  }
}

export { TasksController };
