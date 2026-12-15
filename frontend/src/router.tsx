import { createRouter } from "@tanstack/react-router";
import { ErrorContent } from "@/components/error-content";
import { NotFound } from "@/components/not-found";
import { Spinner } from "@/components/spinner";
import { createInitStatus } from "@/lib/init-status";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    context: { initStatus: createInitStatus() },
    defaultPreload: "intent",
    defaultPendingComponent: Spinner,
    defaultErrorComponent: ErrorContent,
    defaultNotFoundComponent: NotFound,
    scrollRestoration: false,
  });
}
