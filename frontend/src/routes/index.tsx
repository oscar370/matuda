import { ErrorContent } from "@/components/error-content";
import { Spinner } from "@/components/spinner";
import { InitApp } from "@/features/manager/init-app";
import { commands } from "@/lib/bindings";
import { unwrap } from "@/lib/utils";
import {
  createFileRoute,
  redirect,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  // Redirecting before load means an initialized app never shows this page.
  beforeLoad: async () => {
    if (await unwrap(commands.isInitApp())) throw redirect({ to: "/service" });
  },
  component: HomePage,
  pendingComponent: HomePending,
  errorComponent: HomeError,
});

interface HomeMainProps {
  children: ReactNode;
}

function HomeMain(props: HomeMainProps) {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center gap-1">
      {props.children}
    </main>
  );
}

function HomePage() {
  return (
    <HomeMain>
      <span>This will download the binaries and configure Matugen</span>
      <InitApp />
    </HomeMain>
  );
}

function HomePending() {
  return (
    <HomeMain>
      <Spinner />
    </HomeMain>
  );
}

function HomeError(props: ErrorComponentProps) {
  return (
    <HomeMain>
      <ErrorContent {...props} />
    </HomeMain>
  );
}
