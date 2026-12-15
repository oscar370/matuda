import {
  buttonVariants,
  Drawer,
  Surface,
  useOverlayState,
  type UseOverlayStateReturn,
} from "@heroui/react";
import { Link } from "@tanstack/react-router";
import { FileText, Settings, Terminal } from "lucide-react";
import { createContext, use, type ReactNode } from "react";

const ITEMS = [
  { to: "/service", title: "Service", icon: Terminal },
  { to: "/config", title: "Matugen config", icon: FileText },
  { to: "/settings", title: "Settings", icon: Settings },
] as const;

const SidebarContext = createContext<UseOverlayStateReturn | null>(null);

/**
 * Open state of the mobile drawer, for the toggle button in `PageContainer`.
 */
export function useSidebar() {
  const context = use(SidebarContext);
  if (context === null) {
    throw new Error("useSidebar must be used inside <Sidebar>");
  }
  return context;
}

interface SidebarNavProps {
  onNavigate?: () => void;
}

function SidebarNav(props: SidebarNavProps) {
  return (
    <nav>
      <ul className="flex w-full flex-col gap-1">
        {ITEMS.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{
                className: `${buttonVariants({ variant: "secondary" })} w-full justify-start`,
              }}
              inactiveProps={{
                className: `${buttonVariants({ variant: "ghost" })} w-full justify-start`,
              }}
              onClick={props.onNavigate}
            >
              <item.icon />
              <span>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

interface SidebarProps {
  children: ReactNode;
}

/**
 * Fixed sidebar from `md` up; below that, the same links live in a drawer
 * opened from `PageContainer`.
 */
export function Sidebar(props: SidebarProps) {
  const drawer = useOverlayState();

  return (
    <SidebarContext value={drawer}>
      <div className="flex min-h-dvh w-full">
        <Surface className="hidden w-64 shrink-0 flex-col p-2 md:flex">
          <SidebarNav />
        </Surface>

        <div className="min-w-0 flex-1 overflow-hidden">{props.children}</div>
      </div>

      <Drawer.Backdrop isOpen={drawer.isOpen} onOpenChange={drawer.setOpen}>
        <Drawer.Content placement="left">
          <Drawer.Dialog aria-label="Navigation">
            <Drawer.Body>
              <SidebarNav onNavigate={drawer.close} />
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </SidebarContext>
  );
}
