import { ErrorContent } from "@/components/error-content";
import { Spinner } from "@/components/spinner";
import { InitApp } from "@/features/manager/init-app";
import { getIsAppInit } from "@/features/manager/manager.service";
import { useNavigate } from "@solidjs/router";
import { createEffect, createMemo, Errored, Loading } from "solid-js";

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

// Reads the async query under the Loading/Errored boundaries above
function HomeContent() {
  const isAppInit = createMemo(() => getIsAppInit());
  const navigate = useNavigate();

  createEffect(
    () => isAppInit(),
    (init) => {
      if (init) navigate("/service", { replace: true });
    },
  );

  return (
    <>
      <span>This will download the binaries and configure Matugen</span>
      <InitApp />
    </>
  );
}
