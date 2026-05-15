// @design-ref DesignSystem.md
import { PageHeader } from "@/components/layout/page-header";
import { TaskList } from "@/components/tasks/task-list";

export default function TasksPage() {
  return (
    <>
      <PageHeader
        title="Tasks"
        description="Track follow-ups, filings, and approvals across every client."
      />
      <TaskList />
    </>
  );
}
