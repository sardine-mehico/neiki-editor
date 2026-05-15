// @design-ref DesignSystem.md — Task creation form (used inside Dialog)
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TaskStatus } from "./status-badge";
import type { TaskPriority } from "./priority-dot";

export type TaskDraft = {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueAt?: string | null;
};

export function TaskForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: Partial<TaskDraft>;
  onSubmit: (draft: TaskDraft) => void | Promise<void>;
  onCancel?: () => void;
}) {
  const [draft, setDraft] = React.useState<TaskDraft>({
    title: initial?.title ?? "",
    description: initial?.description ?? "",
    status: initial?.status ?? "PENDING",
    priority: initial?.priority ?? "MEDIUM",
    dueAt: initial?.dueAt ?? null,
  });
  const [submitting, setSubmitting] = React.useState(false);

  const canSubmit = draft.title.trim().length > 0 && !submitting;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    try {
      await onSubmit(draft);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label htmlFor="task-title">Title</Label>
        <Input
          id="task-title"
          autoFocus
          placeholder="e.g. Send reminder for invoice #042"
          value={draft.title}
          onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
          required
        />
      </div>

      <div>
        <Label htmlFor="task-description">Description</Label>
        <textarea
          id="task-description"
          rows={3}
          placeholder="Optional context for this task…"
          value={draft.description ?? ""}
          onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
          className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-body text-slate-900 placeholder:text-slate-400 transition-shadow focus-visible:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500/30 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Status</Label>
          <Select
            value={draft.status}
            onValueChange={(v) => setDraft((d) => ({ ...d, status: v as TaskStatus }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="IN_PROGRESS">In progress</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="CANCELLED">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Priority</Label>
          <Select
            value={draft.priority}
            onValueChange={(v) => setDraft((d) => ({ ...d, priority: v as TaskPriority }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LOW">Low</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="URGENT">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="task-due">Due date</Label>
        <Input
          id="task-due"
          type="date"
          value={draft.dueAt ?? ""}
          onChange={(e) => setDraft((d) => ({ ...d, dueAt: e.target.value || null }))}
        />
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" disabled={!canSubmit}>
          {submitting ? "Saving…" : "Save task"}
        </Button>
      </div>
    </form>
  );
}
