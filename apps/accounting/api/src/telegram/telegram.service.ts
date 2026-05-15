import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { Telegraf, type Context } from "telegraf";
import { PrismaService } from "../prisma/prisma.service";

/**
 * Wraps Telegraf in webhook mode. We do NOT call bot.launch() — incoming
 * updates are handed in via `handleUpdate` from TelegramController.
 *
 * User-facing commands:
 *   /start         — onboarding
 *   /link <code>   — link Telegram account to a workspace user
 *   /tasks         — list open tasks
 *   /due           — list upcoming invoices
 */
@Injectable()
export class TelegramService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(TelegramService.name);
  private bot: Telegraf | null = null;

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) {
      this.logger.warn("TELEGRAM_BOT_TOKEN not set — bot disabled.");
      return;
    }

    this.bot = new Telegraf(token);
    this.registerHandlers(this.bot);
  }

  async onModuleDestroy() {
    this.bot?.stop("SIGTERM");
  }

  /** Called by the webhook controller for each incoming Telegram update. */
  async handleUpdate(update: unknown) {
    if (!this.bot) return;
    await this.bot.handleUpdate(update as Parameters<Telegraf["handleUpdate"]>[0]);
  }

  private registerHandlers(bot: Telegraf) {
    bot.start(async (ctx) => {
      await ctx.reply(
        "Welcome to Ledger.\n\nTo link this chat to your workspace, run:\n/link <code>",
      );
    });

    bot.command("link", async (ctx) => {
      const text = "message" in ctx.update ? ctx.update.message.text : "";
      const code = text.split(" ")[1]?.trim();
      if (!code) {
        await ctx.reply("Usage: /link <code> — generate a code from Settings → Telegram.");
        return;
      }
      await this.linkChat(ctx, code);
    });

    bot.command("tasks", async (ctx) => {
      const link = await this.requireLink(ctx);
      if (!link) return;
      const tasks = await this.prisma.task.findMany({
        where: { ownerId: link.userId, status: { in: ["PENDING", "IN_PROGRESS"] } },
        orderBy: { dueAt: "asc" },
        take: 10,
      });
      if (tasks.length === 0) {
        await ctx.reply("No open tasks. ✨");
        return;
      }
      const lines = tasks.map(
        (t, i) =>
          `${i + 1}. ${t.title}${t.dueAt ? ` — due ${t.dueAt.toISOString().slice(0, 10)}` : ""}`,
      );
      await ctx.reply(lines.join("\n"));
    });

    bot.command("due", async (ctx) => {
      const link = await this.requireLink(ctx);
      if (!link) return;
      const upcoming = await this.prisma.invoice.findMany({
        where: { ownerId: link.userId, status: { in: ["SENT", "OVERDUE"] } },
        orderBy: { dueAt: "asc" },
        take: 10,
        include: { client: true },
      });
      if (upcoming.length === 0) {
        await ctx.reply("Nothing outstanding. 🎉");
        return;
      }
      const lines = upcoming.map(
        (inv) =>
          `${inv.number} — ${inv.client.name} — $${(inv.total / 100).toFixed(2)} — due ${inv.dueAt
            .toISOString()
            .slice(0, 10)}`,
      );
      await ctx.reply(lines.join("\n"));
    });

    bot.catch((err) => {
      this.logger.error("Bot error", err as Error);
    });
  }

  private async linkChat(ctx: Context, code: string) {
    // In production, codes would be one-time tokens stored in Redis with TTL.
    // For boilerplate purposes we treat the code as the User.id.
    const user = await this.prisma.user.findUnique({ where: { id: code } });
    if (!user) {
      await ctx.reply("Code not recognized. Generate a fresh one from the web app.");
      return;
    }
    const from = ctx.from;
    if (!from) return;

    await this.prisma.telegramLink.upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        telegramId: BigInt(from.id),
        username: from.username,
      },
      update: {
        telegramId: BigInt(from.id),
        username: from.username,
      },
    });
    await ctx.reply(`Linked to ${user.name}. Try /tasks or /due.`);
  }

  private async requireLink(ctx: Context) {
    const from = ctx.from;
    if (!from) return null;
    const link = await this.prisma.telegramLink.findUnique({
      where: { telegramId: BigInt(from.id) },
    });
    if (!link) {
      await ctx.reply("This chat is not linked. Run /link <code> first.");
      return null;
    }
    return link;
  }

  /** Outbound helper — e.g. notify a user that an invoice was generated. */
  async notify(userId: string, message: string) {
    if (!this.bot) return;
    const link = await this.prisma.telegramLink.findUnique({ where: { userId } });
    if (!link) return;
    await this.bot.telegram.sendMessage(Number(link.telegramId), message);
  }
}
