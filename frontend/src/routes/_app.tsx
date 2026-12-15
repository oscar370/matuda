import { Sidebar } from "@/components/sidebar";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ context }) => {
    if (!(await context.initStatus.isInit())) throw redirect({ to: "/" });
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
