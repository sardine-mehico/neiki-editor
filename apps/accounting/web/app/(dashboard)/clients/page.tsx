// @design-ref DesignSystem.md
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";

export default function ClientsPage() {
  return (
    <>
      <PageHeader title="Clients" description="People and companies you bill." />
      <Card>
        <CardContent>
          <p className="text-body text-slate-500">Client directory coming soon.</p>
        </CardContent>
      </Card>
    </>
  );
}
