import {
  buttonVariants,
  Drawer,
  Surface,
  Tooltip,
  useOverlayState,
  type UseOverlayStateReturn,
} from "@heroui/react";
import { Link } from "@tanstack/react-router";
import { FileText, Settings, Terminal } from "lucide-react";
import {
  createContext,
  use,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const ITEMS = [
  { to: "/service", title: "Service", icon: Terminal },
  { to: "/config", title: "Matugen config", icon: FileText },
  { to: "/settings", title: "Settings", icon: Settings },
] as const;

const LG_QUERY = "(min-width: 64rem)";

const SidebarContext = createContext<UseOverlayStateReturn | null>(null);

export function useSidebar() {
  const context = use(SidebarContext);
  if (context === null) {
    throw new Error("useSidebar must be used inside <Sidebar>");
  }
  return context;
}

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type SidebarItem = (typeof ITEMS)[number];

type SidebarLinkProps = {
  item: SidebarItem;
  collapsible: boolean;
  showTooltip: boolean;
  onNavigate?: () => void;
};

function SidebarLink(props: SidebarLinkProps) {
  const layout = props.collapsible
    ? "size-10 justify-center px-0 lg:w-full lg:justify-start lg:px-4"
    : "w-full justify-start";

  return (
    <Tooltip delay={300} isDisabled={!props.showTooltip}>
      <Tooltip.Trigger<"a">
        role={undefined}
        render={({ ref, ...triggerProps }) => (
          <Link
            {...triggerProps}
            className={undefined}
            ref={ref}
            to={props.item.to}
            aria-label={props.item.title}
            activeOptions={{ exact: true }}
            activeProps={{
              className: `${buttonVariants({ variant: "secondary" })} ${layout}`,
            }}
            inactiveProps={{
              className: `${buttonVariants({ variant: "ghost" })} ${layout}`,
            }}
            onClick={props.onNavigate}
          >
            <props.item.icon />
            <span
              className={props.collapsible ? "hidden lg:inline" : undefined}
            >
              {props.item.title}
            </span>
          </Link>
        )}
      />
      <Tooltip.Content placement="right" showArrow>
        <Tooltip.Arrow />
        {props.item.title}
      </Tooltip.Content>
    </Tooltip>
  );
}

type SidebarNavProps = {
  collapsible?: boolean;
  onNavigate?: () => void;
};

function SidebarNav(props: SidebarNavProps) {
  const isLarge = useMediaQuery(LG_QUERY);
  const collapsible = props.collapsible ?? false;

  return (
    <nav>
      <ul className="flex w-full flex-col items-center gap-1 lg:items-stretch">
        {ITEMS.map((item) => (
          <li key={item.to} className={collapsible ? undefined : "w-full"}>
            <SidebarLink
              item={item}
              collapsible={collapsible}
              showTooltip={collapsible && !isLarge}
              onNavigate={props.onNavigate}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

type SidebarProps = {
  children: ReactNode;
};

export function Sidebar(props: SidebarProps) {
  const drawer = useOverlayState();

  return (
    <SidebarContext value={drawer}>
      <div className="flex min-h-dvh w-full">
        <aside className="sticky top-0 hidden h-dvh shrink-0 p-2 md:flex lg:w-64">
          <Surface
            variant="secondary"
            className="flex w-full flex-col rounded-3xl p-2"
          >
            <SidebarNav collapsible />
          </Surface>
        </aside>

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
