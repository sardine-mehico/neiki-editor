import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { PrismaService } from "../prisma/prisma.service";
import { InvoicesService } from "../invoices/invoices.service";
import { QUEUE_INVOICES } from "../queue/queue.module";
import {
  GenerateInvoiceJob,
  JOB_GENERATE_INVOICE,
  RecurringService,
} from "./recurring.service";

type LineItemTemplate = {
  description: string;
  quantity: number;
  unitPrice: number;
  taxRateBps?: number;
};

@Processor(QUEUE_INVOICES)
export class RecurringProcessor extends WorkerHost {
  private readonly logger = new Logger(RecurringProcessor.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly invoices: InvoicesService,
    private readonly recurring: RecurringService,
  ) {
    super();
  }

  async process(job: Job<GenerateInvoiceJob>): Promise<void> {
    if (job.name !== JOB_GENERATE_INVOICE) return;

    const rule = await this.prisma.recurringRule.findUnique({
      where: { id: job.data.ruleId },
    });
    if (!rule || !rule.active) return;

    const template = (rule.templateJson ?? {}) as {
      lineItems?: LineItemTemplate[];
      notes?: string;
      dueInDays?: number;
    };
    const lineItems = template.lineItems ?? [];
    if (lineItems.length === 0) {
      this.logger.warn(`Rule ${rule.id} has no line items — skipping generation.`);
    } else {
      const dueAt = new Date();
      dueAt.setDate(dueAt.getDate() + (template.dueInDays ?? 14));

      await this.invoices.createFromLineItems({
        ownerId: rule.ownerId,
        clientId: rule.clientId,
        currency: rule.currency,
        dueAt,
        notes: template.notes,
        lineItems,
        recurringRuleId: rule.id,
      });
      this.logger.log(`Generated invoice from rule ${rule.id}`);
    }

    // Advance and re-schedule.
    const nextRunAt = this.recurring.computeNextRun(rule.nextRunAt, rule.cadence);
    const updated = await this.prisma.recurringRule.update({
      where: { id: rule.id },
      data: { lastRunAt: new Date(), nextRunAt, pendingJobId: null },
    });
    await this.recurring.scheduleNext(updated);
  }
}
