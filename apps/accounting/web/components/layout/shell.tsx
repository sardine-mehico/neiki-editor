// @design-ref DesignSystem.md — Dashboard shell composition
import { Sidebar } from "./sidebar";
import { CommandBar } from "./command-bar";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full bg-page">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <CommandBar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
