import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
  UnauthorizedException,
} from "@nestjs/common";
import { TaskStatus } from "@prisma/client";
import { TasksService } from "./tasks.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";

// In a real app this would come from an AuthGuard + JWT decoded user.
// For the boilerplate we read `x-user-id` so the API can be exercised end-to-end.
function requireUserId(header?: string): string {
  if (!header) throw new UnauthorizedException("Missing x-user-id header");
  return header;
}

@Controller("tasks")
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  list(@Headers("x-user-id") userId: string, @Query("status") status?: TaskStatus) {
    return this.tasks.list(requireUserId(userId), status);
  }

  @Post()
  create(@Headers("x-user-id") userId: string, @Body() dto: CreateTaskDto) {
    return this.tasks.create(requireUserId(userId), dto);
  }

  @Patch(":id")
  update(
    @Headers("x-user-id") userId: string,
    @Param("id") id: string,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasks.update(requireUserId(userId), id, dto);
  }

  @Delete(":id")
  remove(@Headers("x-user-id") userId: string, @Param("id") id: string) {
    return this.tasks.remove(requireUserId(userId), id);
  }
}
