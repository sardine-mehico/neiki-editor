import { Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, TaskStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  list(ownerId: string, status?: TaskStatus) {
    return this.prisma.task.findMany({
      where: { ownerId, ...(status ? { status } : {}) },
      orderBy: [{ status: "asc" }, { dueAt: "asc" }, { createdAt: "desc" }],
    });
  }

  async get(ownerId: string, id: string) {
    const task = await this.prisma.task.findFirst({ where: { id, ownerId } });
    if (!task) throw new NotFoundException("Task not found");
    return task;
  }

  create(ownerId: string, dto: CreateTaskDto) {
    const data: Prisma.TaskCreateInput = {
      title: dto.title,
      description: dto.description,
      status: dto.status,
      priority: dto.priority,
      dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined,
      owner: { connect: { id: ownerId } },
      ...(dto.invoiceId ? { invoice: { connect: { id: dto.invoiceId } } } : {}),
    };
    return this.prisma.task.create({ data });
  }

  async update(ownerId: string, id: string, dto: UpdateTaskDto) {
    await this.get(ownerId, id);
    const completedAt =
      dto.status === "COMPLETED"
        ? new Date()
        : dto.status && dto.status !== "COMPLETED"
          ? null
          : undefined;

    return this.prisma.task.update({
      where: { id },
      data: {
        ...dto,
        dueAt: dto.dueAt === null ? null : dto.dueAt ? new Date(dto.dueAt) : undefined,
        completedAt: completedAt ?? undefined,
      },
    });
  }

  async remove(ownerId: string, id: string) {
    await this.get(ownerId, id);
    await this.prisma.task.delete({ where: { id } });
    return { ok: true };
  }
}
