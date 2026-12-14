import { RouteSectionProps } from "@solidjs/router";
import { Loading } from "solid-js";
import { Toaster } from "solid-sonner";
import { Spinner } from "./spinner";

export function Providers(props: RouteSectionProps) {
  return (
    <>
      {/* Route components are lazy(): their chunk load needs a boundary */}
      <Loading fallback={<Spinner />}>{props.children}</Loading>

      <Toaster
        theme="system"
        closeButton
        toastOptions={{
          classNames: { toast: "bg-base-200!", closeButton: "bg-base-200!" },
        }}
      />
    </>
  );
}
