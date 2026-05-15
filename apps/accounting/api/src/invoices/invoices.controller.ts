import { Controller, Get, Headers, UnauthorizedException } from "@nestjs/common";
import { InvoicesService } from "./invoices.service";

@Controller("invoices")
export class InvoicesController {
  constructor(private readonly invoices: InvoicesService) {}

  @Get()
  list(@Headers("x-user-id") userId: string) {
    if (!userId) throw new UnauthorizedException("Missing x-user-id header");
    return this.invoices.list(userId);
  }
}
