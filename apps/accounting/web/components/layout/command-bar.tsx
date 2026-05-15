// @design-ref DesignSystem.md — Top command bar
"use client";

import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CommandBar() {
  return (
    <header className="h-14 shrink-0 bg-white border-b border-slate-200">
      <div className="h-full px-6 flex items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search tasks, invoices, clients…"
            aria-label="Search"
            className="h-9 w-full rounded-md border border-slate-200 bg-slate-50 pl-9 pr-16 text-body text-slate-900 placeholder:text-slate-400 transition-shadow focus-visible:outline-none focus-visible:border-indigo-500 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-indigo-500/30"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
            <span>⌘</span>
            <span>K</span>
          </kbd>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          <Button size="md" variant="primary">
            <Plus className="h-4 w-4" />
            New
          </Button>
          <div className="ml-2 h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-slate-700 ring-1 ring-slate-200" aria-label="Account" />
        </div>
      </div>
    </header>
  );
}
