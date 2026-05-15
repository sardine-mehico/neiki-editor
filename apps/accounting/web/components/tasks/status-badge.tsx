// @design-ref DesignSystem.md §6 — Badge (status)
import { Badge } from "@/components/ui/badge";
import { Circle, CircleDot, CheckCircle2, MinusCircle } from "lucide-react";

export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

const META: Record<
  TaskStatus,
  { label: string; tone: "pending" | "progress" | "success" | "neutral"; Icon: React.ComponentType<{ className?: string }> }
> = {
  PENDING:     { label: "Pending",     tone: "pending",  Icon: Circle },
  IN_PROGRESS: { label: "In progress", tone: "progress", Icon: CircleDot },
  COMPLETED:   { label: "Completed",   tone: "success",  Icon: CheckCircle2 },
  CANCELLED:   { label: "Cancelled",   tone: "neutral",  Icon: MinusCircle },
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  const { label, tone, Icon } = META[status];
  return (
    <Badge tone={tone}>
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}
