import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/config")({
  component: ConfigPage,
});

function ConfigPage() {
  return <h1>Config</h1>;
}
