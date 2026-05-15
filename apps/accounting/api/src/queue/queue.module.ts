import { Global, Module } from "@nestjs/common";
import { BullModule } from "@nestjs/bullmq";

export const QUEUE_INVOICES = "invoices";

@Global()
@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL ?? "redis://localhost:6379",
      },
    }),
    BullModule.registerQueue({ name: QUEUE_INVOICES }),
  ],
  exports: [BullModule],
})
export class QueueModule {}
