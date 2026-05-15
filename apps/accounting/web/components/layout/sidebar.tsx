// @design-ref DesignSystem.md — Sidebar nav
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListTodo,
  FileText,
  Users,
  Repeat,
  Settings,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const PRIMARY: NavItem[] = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "Tasks", icon: ListTodo },
  { href: "/invoices", label: "Invoices", icon: FileText },
  { href: "/clients", label: "Clients", icon: Users },
];

const SECONDARY: NavItem[] = [
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col bg-white border-r border-slate-200">
      {/* Brand */}
      <div className="h-14 px-5 flex items-center gap-2 border-b border-slate-200">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-white">
          <Wallet className="h-4 w-4" />
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-data text-slate-900">Ledger</span>
          <span className="text-caption text-slate-400">Workspace</span>
        </div>
      </div>

      {/* Sections */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-6">
        <NavSection label="Workspace" items={PRIMARY} pathname={pathname} />
        <NavSection label="Account" items={SECONDARY} pathname={pathname} />
      </nav>

      {/* Footer card */}
      <div className="px-3 pb-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-caption text-slate-500">
            <Repeat className="h-3.5 w-3.5" />
            Next invoice run
          </div>
          <div className="mt-1 text-data text-slate-900 tabular">in 3 days</div>
        </div>
      </div>
    </aside>
  );
}

function NavSection({
  label,
  items,
  pathname,
}: {
  label: string;
  items: NavItem[];
  pathname: string;
}) {
  return (
    <div>
      <div className="px-2 mb-2 text-caption uppercase tracking-wider text-slate-400">
        {label}
      </div>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href as never}
                className={cn(
                  "group flex items-center gap-2.5 rounded-md px-2.5 h-8 text-data transition-colors",
                  active
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600",
                  )}
                />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
