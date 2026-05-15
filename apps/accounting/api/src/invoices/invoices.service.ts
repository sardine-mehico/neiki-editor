import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";

type LineItemInput = {
  description: string;
  quantity: number;
  unitPrice: number; // cents
  taxRateBps?: number;
};

@Injectable()
export class InvoicesService {
  constructor(private readonly prisma: PrismaService) {}

  list(ownerId: string) {
    return this.prisma.invoice.findMany({
      where: { ownerId },
      orderBy: { issuedAt: "desc" },
      include: { client: true },
    });
  }

  /**
   * Creates an invoice from a list of line items, computing totals in integer
   * cents. Used by both the HTTP controller and the recurring processor.
   */
  async createFromLineItems(input: {
    ownerId: string;
    clientId: string;
    currency?: string;
    dueAt: Date;
    notes?: string;
    lineItems: LineItemInput[];
    recurringRuleId?: string;
  }) {
    const subtotal = input.lineItems.reduce((s, li) => s + li.quantity * li.unitPrice, 0);
    const taxTotal = input.lineItems.reduce(
      (s, li) => s + Math.round((li.quantity * li.unitPrice * (li.taxRateBps ?? 0)) / 10000),
      0,
    );

    const number = await this.nextInvoiceNumber();

    const data: Prisma.InvoiceCreateInput = {
      number,
      owner: { connect: { id: input.ownerId } },
      client: { connect: { id: input.clientId } },
      currency: input.currency ?? "USD",
      subtotal,
      taxTotal,
      total: subtotal + taxTotal,
      dueAt: input.dueAt,
      notes: input.notes,
      ...(input.recurringRuleId
        ? { recurringRule: { connect: { id: input.recurringRuleId } } }
        : {}),
      lineItems: {
        create: input.lineItems.map((li) => ({
          description: li.description,
          quantity: li.quantity,
          unitPrice: li.unitPrice,
          taxRateBps: li.taxRateBps ?? 0,
        })),
      },
    };

    return this.prisma.invoice.create({ data, include: { lineItems: true } });
  }

  private async nextInvoiceNumber(): Promise<string> {
    // Naive sequential numbering. Replace with per-tenant counters in production.
    const count = await this.prisma.invoice.count();
    return `INV-${String(count + 1).padStart(4, "0")}`;
  }
}
