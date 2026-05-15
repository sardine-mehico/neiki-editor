import { Injectable, Logger } from "@nestjs/common";
import { InjectQueue } from "@nestjs/bullmq";
import { Queue } from "bullmq";
import { RecurrenceCadence, RecurringRule } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { QUEUE_INVOICES } from "../queue/queue.module";

export const JOB_GENERATE_INVOICE = "invoice:generate";

export type GenerateInvoiceJob = {
  ruleId: string;
};

@Injectable()
export class RecurringService {
  private readonly logger = new Logger(RecurringService.name);

  constructor(
    private readonly prisma: PrismaService,
    @InjectQueue(QUEUE_INVOICES) private readonly queue: Queue<GenerateInvoiceJob>,
  ) {}

  /**
   * Enqueues a delayed BullMQ job for `nextRunAt`. Stores the resulting job id
   * on the rule so we can cancel/reschedule without scanning the queue.
   */
  async scheduleNext(rule: RecurringRule) {
    if (!rule.active) return;
    if (rule.endsAt && rule.nextRunAt > rule.endsAt) return;

    const delay = Math.max(0, rule.nextRunAt.getTime() - Date.now());
    const job = await this.queue.add(
      JOB_GENERATE_INVOICE,
      { ruleId: rule.id },
      {
        delay,
        jobId: `rule:${rule.id}:${rule.nextRunAt.toISOString()}`,
        removeOnComplete: 1000,
        removeOnFail: 1000,
        attempts: 5,
        backoff: { type: "exponential", delay: 30_000 },
      },
    );

    await this.prisma.recurringRule.update({
      where: { id: rule.id },
      data: { pendingJobId: job.id ?? null },
    });

    this.logger.log(
      `Scheduled rule ${rule.id} → job ${job.id} in ${Math.round(delay / 1000)}s`,
    );
  }

  /**
   * Advances `nextRunAt` by the rule's cadence. Stops scheduling once we pass
   * `endsAt`.
   */
  computeNextRun(current: Date, cadence: RecurrenceCadence): Date {
    const d = new Date(current);
    switch (cadence) {
      case "WEEKLY":    d.setDate(d.getDate() + 7); break;
      case "BIWEEKLY":  d.setDate(d.getDate() + 14); break;
      case "MONTHLY":   d.setMonth(d.getMonth() + 1); break;
      case "QUARTERLY": d.setMonth(d.getMonth() + 3); break;
      case "YEARLY":    d.setFullYear(d.getFullYear() + 1); break;
    }
    return d;
  }
}
