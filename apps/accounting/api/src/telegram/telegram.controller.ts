import {
  Body,
  Controller,
  ForbiddenException,
  Headers,
  HttpCode,
  Post,
} from "@nestjs/common";
import { TelegramService } from "./telegram.service";

/**
 * Telegram webhook endpoint.
 *
 * Set the bot's webhook to:
 *   https://your-host/telegram/webhook
 * with secret_token = TELEGRAM_WEBHOOK_SECRET. Telegram echoes the secret as
 * the `x-telegram-bot-api-secret-token` header on each request.
 */
@Controller("telegram")
export class TelegramController {
  constructor(private readonly bot: TelegramService) {}

  @Post("webhook")
  @HttpCode(200)
  async webhook(
    @Headers("x-telegram-bot-api-secret-token") secret: string | undefined,
    @Body() update: unknown,
  ) {
    const expected = process.env.TELEGRAM_WEBHOOK_SECRET;
    if (expected && secret !== expected) {
      throw new ForbiddenException("Invalid webhook secret");
    }
    await this.bot.handleUpdate(update);
    return { ok: true };
  }
}
