// @design-ref DesignSystem.md
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatRelativeDate } from "@/lib/utils";

type Row = {
  id: string;
  number: string;
  client: string;
  status: "DRAFT" | "SENT" | "PAID" | "OVERDUE";
  dueAt: string;
  total: number;
};

const ROWS: Row[] = [
  { id: "i1", number: "INV-0142", client: "Northbeam Studio",   status: "SENT",    dueAt: "2026-05-22", total: 480000 },
  { id: "i2", number: "INV-0141", client: "Atlas Software",     status: "OVERDUE", dueAt: "2026-05-10", total: 230000 },
  { id: "i3", number: "INV-0140", client: "Helio Labs",         status: "PAID",    dueAt: "2026-05-08", total: 125000 },
  { id: "i4", number: "INV-0139", client: "Vector Partners",    status: "DRAFT",   dueAt: "2026-05-30", total: 600000 },
];

const TONE = {
  DRAFT: "neutral",
  SENT: "progress",
  PAID: "success",
  OVERDUE: "danger",
} as const;

export function UpcomingInvoices() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Upcoming invoices</CardTitle>
          <CardDescription>Next 14 days</CardDescription>
        </div>
        <button className="text-caption text-slate-500 hover:text-slate-900">View all</button>
      </CardHeader>
      <CardContent className="p-0">
        <ul role="list" className="divide-y divide-slate-200">
          {ROWS.map((r) => (
            <li key={r.id} className="px-6 py-3.5 flex items-center gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-data text-slate-900">{r.number}</p>
                  <Badge tone={TONE[r.status]}>{r.status.toLowerCase()}</Badge>
                </div>
                <p className="text-caption text-slate-500 truncate">{r.client}</p>
              </div>
              <div className="text-right">
                <p className="text-data text-slate-900 tabular">{formatCurrency(r.total)}</p>
                <p className="text-caption text-slate-500">due {formatRelativeDate(r.dueAt)}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
