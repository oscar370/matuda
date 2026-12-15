import { Sidebar } from "@/components/sidebar";
import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  beforeLoad: async () => {
    if (!(await unwrap(commands.isInitApp()))) throw redirect({ to: "/" });
  },
  component: AppLayout,
});

function AppLayout() {
  return (
    <Sidebar>
      <Outlet />
    </Sidebar>
  );
}
