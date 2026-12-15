import { PageContainer } from "@/components/page-container";
import { ConfigForm } from "@/features/config/config-form";
import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/config")({
  loader: () => unwrap(commands.getConfig()),
  // Only reload after an invalidation, so unsaved edits are not overwritten.
  staleTime: Infinity,
  component: ConfigPage,
});

function ConfigPage() {
  const config = Route.useLoaderData();

  return (
    <PageContainer title="Config">
      <ConfigForm key={JSON.stringify(config)} config={config} />
    </PageContainer>
  );
}
