import { Toast } from "@heroui/react";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "@/features/theme/theme-provider";
import { THEME_SCRIPT } from "@/features/theme/theme-script";
import type { InitStatus } from "@/lib/init-status";
import { useAppStore } from "@/stores/app-store";
import "@/index.css";

type RouterContext = {
  initStatus: InitStatus;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Matuda" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

type RootShellProps = {
  children: ReactNode;
};

function RootShell(props: RootShellProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="bg-background text-foreground">
        <noscript>You need to enable JavaScript to run this app.</noscript>
        {props.children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  // The store skips hydration on creation (see app-store.ts): load the
  // persisted versions once the app runs in the browser.
  useEffect(() => {
    void useAppStore.persist.rehydrate();
  }, []);

  return (
    <ThemeProvider>
      <Outlet />
      <Toast.Provider />
      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </ThemeProvider>
  );
}
