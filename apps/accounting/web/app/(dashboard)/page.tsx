// @design-ref DesignSystem.md — Dashboard home, Bento layout
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { UpcomingInvoices } from "@/components/dashboard/upcoming-invoices";
import { TaskList } from "@/components/tasks/task-list";
import { Download } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="A snapshot of your books — receivables, work-in-progress, and recurring runs."
        actions={
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Export
          </Button>
        }
      />

      {/* Bento grid */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-3">
          <KpiCard label="Outstanding" value="$48,210" delta="+12.4% MoM" trend="up" index={0} />
        </div>
        <div className="col-span-12 md:col-span-3">
          <KpiCard label="Paid this month" value="$112,940" delta="+4.2%" trend="up" index={1} />
        </div>
        <div className="col-span-12 md:col-span-3">
          <KpiCard label="Overdue" value="$6,800" delta="2 invoices" trend="down" index={2} />
        </div>
        <div className="col-span-12 md:col-span-3">
          <KpiCard label="Active tasks" value="14" delta="3 due this week" trend="flat" index={3} />
        </div>

        <div className="col-span-12 lg:col-span-8">
          <TaskList />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <UpcomingInvoices />
        </div>
      </div>
    </>
  );
}
