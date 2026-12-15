import { createRouter } from "@tanstack/react-router";
import { ErrorContent } from "@/components/error-content";
import { Spinner } from "@/components/spinner";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultPreload: "intent",
    defaultPendingComponent: Spinner,
    defaultErrorComponent: ErrorContent,
    scrollRestoration: false,
  });
}
