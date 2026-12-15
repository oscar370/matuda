import { PageContainer } from "@/components/page-container";
import { ServiceActions } from "@/features/service/service-actions";
import { ServiceStatus } from "@/features/service/service-status";
import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/service")({
  loader: () => unwrap(commands.getServiceStatus()),
  component: ServicePage,
});

function ServicePage() {
  const status = Route.useLoaderData();

  return (
    <PageContainer title="Service">
      <div className="mx-auto">
        <ServiceActions />
      </div>
      <ServiceStatus status={status} />
    </PageContainer>
  );
}
