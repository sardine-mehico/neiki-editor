import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./prisma/prisma.module";
import { QueueModule } from "./queue/queue.module";
import { TasksModule } from "./tasks/tasks.module";
import { InvoicesModule } from "./invoices/invoices.module";
import { RecurringModule } from "./recurring/recurring.module";
import { TelegramModule } from "./telegram/telegram.module";
import { HealthModule } from "./health/health.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    QueueModule,
    TasksModule,
    InvoicesModule,
    RecurringModule,
    TelegramModule,
    HealthModule,
  ],
})
export class AppModule {}
