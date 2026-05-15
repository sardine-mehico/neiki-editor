// @design-ref DesignSystem.md — Task list (view / add / remove)
"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, CalendarDays, Filter } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogTrigger,
} from "@/components/ui/dialog";
import { StatusBadge, type TaskStatus } from "./status-badge";
import { PriorityDot, type TaskPriority } from "./priority-dot";
import { TaskForm, type TaskDraft } from "./task-form";
import { cn, formatRelativeDate } from "@/lib/utils";
import { fadeUp, fadeUpTransition } from "@/lib/motion";

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueAt?: string | null;
  createdAt: string;
};

const SEED: Task[] = [
  {
    id: "t_1",
    title: "Reconcile bank statement for April",
    description: "Match Stripe payouts against invoices 0118–0142.",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueAt: "2026-05-18",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t_2",
    title: "Send Q2 retainer invoice to Northbeam",
    status: "PENDING",
    priority: "MEDIUM",
    dueAt: "2026-05-20",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t_3",
    title: "Approve recurring rule for Atlas Studio",
    status: "PENDING",
    priority: "LOW",
    dueAt: null,
    createdAt: new Date().toISOString(),
  },
  {
    id: "t_4",
    title: "Quarterly tax filing — federal estimate",
    status: "COMPLETED",
    priority: "URGENT",
    dueAt: "2026-04-15",
    createdAt: new Date().toISOString(),
  },
];

type Filter = "ALL" | TaskStatus;

export function TaskList() {
  const [tasks, setTasks] = React.useState<Task[]>(SEED);
  const [filter, setFilter] = React.useState<Filter>("ALL");
  const [open, setOpen] = React.useState(false);

  const visible = React.useMemo(
    () => (filter === "ALL" ? tasks : tasks.filter((t) => t.status === filter)),
    [tasks, filter],
  );

  function addTask(draft: TaskDraft) {
    const next: Task = {
      id: `t_${Math.random().toString(36).slice(2, 9)}`,
      ...draft,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [next, ...prev]);
    setOpen(false);
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Tasks</CardTitle>
          <CardDescription>
            {tasks.length} total · {tasks.filter((t) => t.status !== "COMPLETED" && t.status !== "CANCELLED").length} open
          </CardDescription>
        </div>

        <div className="flex items-center gap-2">
          <FilterChips value={filter} onChange={setFilter} />

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="primary" size="md">
                <Plus className="h-4 w-4" />
                New task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New task</DialogTitle>
                <DialogDescription>
                  Capture work that needs to be done — invoices, follow-ups, filings.
                </DialogDescription>
              </DialogHeader>
              <DialogBody>
                <TaskForm onSubmit={addTask} onCancel={() => setOpen(false)} />
              </DialogBody>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {visible.length === 0 ? (
          <EmptyState onCreate={() => setOpen(true)} />
        ) : (
          <ul role="list" className="divide-y divide-slate-200">
            <AnimatePresence initial={false}>
              {visible.map((task, idx) => (
                <motion.li
                  key={task.id}
                  initial={fadeUp.initial}
                  animate={fadeUp.animate}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  transition={{ ...fadeUpTransition, delay: idx * 0.02 }}
                >
                  <TaskRow task={task} onRemove={() => removeTask(task.id)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function TaskRow({ task, onRemove }: { task: Task; onRemove: () => void }) {
  const overdue =
    task.dueAt &&
    task.status !== "COMPLETED" &&
    task.status !== "CANCELLED" &&
    new Date(task.dueAt) < new Date();

  return (
    <div className="group flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50/60 transition-colors">
      <PriorityDot priority={task.priority} />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p
            className={cn(
              "text-data text-slate-900 truncate",
              (task.status === "COMPLETED" || task.status === "CANCELLED") &&
                "text-slate-400 line-through",
            )}
          >
            {task.title}
          </p>
        </div>
        {task.description && (
          <p className="text-caption text-slate-500 truncate mt-0.5">{task.description}</p>
        )}
      </div>

      <div className="hidden sm:flex items-center gap-1.5 text-caption text-slate-500 tabular w-32 justify-end">
        <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
        <span className={cn(overdue && "text-red-600 font-medium")}>
          {formatRelativeDate(task.dueAt)}
        </span>
      </div>

      <div className="w-32 flex justify-end">
        <StatusBadge status={task.status} />
      </div>

      <Button
        variant="ghost"
        size="icon"
        aria-label={`Remove ${task.title}`}
        onClick={onRemove}
        className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-slate-400 hover:text-red-600 hover:bg-red-50"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

function FilterChips({
  value,
  onChange,
}: {
  value: Filter;
  onChange: (f: Filter) => void;
}) {
  const FILTERS: { value: Filter; label: string }[] = [
    { value: "ALL", label: "All" },
    { value: "PENDING", label: "Pending" },
    { value: "IN_PROGRESS", label: "In progress" },
    { value: "COMPLETED", label: "Completed" },
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter tasks"
      className="hidden md:inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5"
    >
      {FILTERS.map((f) => (
        <button
          key={f.value}
          role="tab"
          aria-selected={value === f.value}
          onClick={() => onChange(f.value)}
          className={cn(
            "h-7 px-2.5 rounded-[6px] text-caption transition-colors",
            value === f.value
              ? "bg-white text-slate-900 border border-slate-200"
              : "text-slate-500 hover:text-slate-700",
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center mb-3">
        <Filter className="h-4 w-4 text-slate-400" />
      </div>
      <h3 className="text-h2 text-slate-900">Nothing here yet</h3>
      <p className="mt-1 text-body text-slate-500 max-w-sm">
        No tasks match this filter. Create one to keep work moving.
      </p>
      <Button onClick={onCreate} variant="primary" className="mt-4">
        <Plus className="h-4 w-4" />
        New task
      </Button>
    </div>
  );
}
