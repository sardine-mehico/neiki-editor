import { Module } from "@nestjs/common";
import { InvoicesModule } from "../invoices/invoices.module";
import { RecurringController } from "./recurring.controller";
import { RecurringService } from "./recurring.service";
import { RecurringProcessor } from "./recurring.processor";

@Module({
  imports: [InvoicesModule],
  controllers: [RecurringController],
  providers: [RecurringService, RecurringProcessor],
  exports: [RecurringService],
})
export class RecurringModule {}
