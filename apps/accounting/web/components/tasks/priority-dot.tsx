// @design-ref DesignSystem.md
import { cn } from "@/lib/utils";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

const COLOR: Record<TaskPriority, string> = {
  LOW: "bg-slate-300",
  MEDIUM: "bg-indigo-400",
  HIGH: "bg-amber-500",
  URGENT: "bg-red-500",
};

export function PriorityDot({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={cn("inline-block h-2 w-2 rounded-full", COLOR[priority])}
      aria-label={`Priority: ${priority.toLowerCase()}`}
    />
  );
}
