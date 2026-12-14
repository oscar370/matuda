import { ErrorContent } from "@/components/error-content";
import { Spinner } from "@/components/spinner";
import { InitApp } from "@/features/manager/init-app";
import { getIsAppInit } from "@/features/manager/manager.service";
import { Errored, Loading, Show } from "solid-js";

export default function Home() {
  return (
    <main class="flex h-dvh w-full flex-col items-center justify-center gap-1">
      <Errored fallback={<ErrorContent />}>
        <Loading fallback={<Spinner />}>
          <HomeContent />
        </Loading>
      </Errored>
    </main>
  );
}

// Reads the async query under the Loading/Errored boundaries above. When the
// app is already initialized the query redirects to /service and the read stays
// pending, so the spinner shows instead of this content.
function HomeContent() {
  return (
    <Show when={!getIsAppInit()}>
      <span>This will download the binaries and configure Matugen</span>
      <InitApp />
    </Show>
  );
}
