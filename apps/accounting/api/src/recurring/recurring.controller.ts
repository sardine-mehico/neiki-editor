import {
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  UnauthorizedException,
} from "@nestjs/common";
import { IsEnum, IsISO8601, IsInt, IsOptional, IsString, Min } from "class-validator";
import { RecurrenceCadence } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { RecurringService } from "./recurring.service";

class CreateRecurringRuleDto {
  @IsString() name!: string;
  @IsString() clientId!: string;
  @IsEnum(RecurrenceCadence) cadence!: RecurrenceCadence;
  @IsInt() @Min(1) anchorDay!: number;
  @IsOptional() @IsString() currency?: string;
  @IsISO8601() nextRunAt!: string;
  // Free-form JSON for line items / notes — validated by the processor.
  templateJson!: unknown;
}

function requireUserId(header?: string) {
  if (!header) throw new UnauthorizedException("Missing x-user-id header");
  return header;
}

@Controller("recurring-rules")
export class RecurringController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly recurring: RecurringService,
  ) {}

  @Get()
  list(@Headers("x-user-id") userId: string) {
    return this.prisma.recurringRule.findMany({
      where: { ownerId: requireUserId(userId) },
      orderBy: { nextRunAt: "asc" },
    });
  }

  @Post()
  async create(@Headers("x-user-id") userId: string, @Body() dto: CreateRecurringRuleDto) {
    const ownerId = requireUserId(userId);
    const rule = await this.prisma.recurringRule.create({
      data: {
        name: dto.name,
        cadence: dto.cadence,
        anchorDay: dto.anchorDay,
        currency: dto.currency ?? "USD",
        nextRunAt: new Date(dto.nextRunAt),
        templateJson: dto.templateJson as object,
        owner: { connect: { id: ownerId } },
        client: { connect: { id: dto.clientId } },
      },
    });
    await this.recurring.scheduleNext(rule);
    return rule;
  }

  @Post(":id/run-now")
  async runNow(@Headers("x-user-id") userId: string, @Param("id") id: string) {
    const ownerId = requireUserId(userId);
    const rule = await this.prisma.recurringRule.update({
      where: { id },
      data: { nextRunAt: new Date() },
    });
    if (rule.ownerId !== ownerId) throw new UnauthorizedException();
    await this.recurring.scheduleNext(rule);
    return { ok: true };
  }
}
