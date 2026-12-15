import { Sidebar } from "@/components/sidebar";
import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  // Without the binaries and the service these pages cannot work.
  beforeLoad: async () => {
    if (!(await unwrap(commands.isInitApp()))) throw redirect({ to: "/" });
  },
  component: AppLayout,
});

function AppLayout() {
  return (
    <Sidebar>
      {/* Child routes render their pending and error components here, so the
          sidebar stays visible while a page loads. */}
      <Outlet />
    </Sidebar>
  );
}
