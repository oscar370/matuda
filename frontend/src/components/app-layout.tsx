import { RouteSectionProps, useLinkState } from "@solidjs/router";
import { FileText, Settings, Terminal } from "@lucide/solid";
import type { JSX } from "@solidjs/web";
import { For, Loading } from "solid-js";
import { Sidebar, SidebarContent, SidebarPanel } from "./sidebar";
import { Spinner } from "./spinner";

const ITEMS = [
  { to: "/service", title: "Service", icon: Terminal },
  { to: "/config", title: "Matugen config", icon: FileText },
  { to: "/settings", title: "Settings", icon: Settings },
];

function MenuLink(props: {
  href: string;
  title: string;
  children: JSX.Element;
}) {
  const link = useLinkState(() => props.href, { end: true });

  return (
    <a
      href={props.href}
      class={[
        "is-drawer-close:tooltip is-drawer-close:tooltip-right",
        { "menu-active": link.active() },
      ]}
      data-tip={props.title}
    >
      {props.children}
    </a>
  );
}

export default function AppLayout(props: RouteSectionProps) {
  return (
    <Sidebar>
      <SidebarContent>
        {/* Keeps the sidebar visible while a lazy page chunk or its data loads.
            Only shows on a cold start: afterwards navigations keep the previous
            page until the next one is ready. */}
        <Loading fallback={<Spinner />}>{props.children}</Loading>
      </SidebarContent>

      <SidebarPanel>
        <ul class="menu w-full grow gap-1">
          <For each={ITEMS}>
            {(i) => {
              const Icon = i.icon;
              return (
                <li>
                  <MenuLink href={i.to} title={i.title}>
                    <Icon />
                    <span class="is-drawer-close:hidden">{i.title}</span>
                  </MenuLink>
                </li>
              );
            }}
          </For>
        </ul>
      </SidebarPanel>
    </Sidebar>
  );
}
