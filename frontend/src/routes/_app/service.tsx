import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/service")({
  component: ServicePage,
});

function ServicePage() {
  return <h1>Service</h1>;
}
