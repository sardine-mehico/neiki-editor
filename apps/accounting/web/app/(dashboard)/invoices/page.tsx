// @design-ref DesignSystem.md
import { PageHeader } from "@/components/layout/page-header";
import { UpcomingInvoices } from "@/components/dashboard/upcoming-invoices";

export default function InvoicesPage() {
  return (
    <>
      <PageHeader title="Invoices" description="Drafts, sent, and overdue — all in one place." />
      <UpcomingInvoices />
    </>
  );
}
