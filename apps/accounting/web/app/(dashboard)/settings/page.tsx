// @design-ref DesignSystem.md
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Workspace, billing, integrations." />
      <Card>
        <CardContent>
          <p className="text-body text-slate-500">Settings module to be implemented.</p>
        </CardContent>
      </Card>
    </>
  );
}
