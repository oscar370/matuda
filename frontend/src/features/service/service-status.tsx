import { ErrorContent } from "@/components/error-content";
import { Spinner } from "@/components/spinner";
import { revalidate } from "@solidjs/router";
import { createMemo, Errored, Loading, onSettled, refresh } from "solid-js";
import { getServiceStatus } from "./service.service";

export function ServiceStatus() {
  const serviceStatus = createMemo(() => getServiceStatus());
  const handleRefresh = () => {
    // query() keeps serving its cached entry while it has live readers
    revalidate(getServiceStatus.key);
    refresh(serviceStatus);
  };

  onSettled(() => {
    window.addEventListener("service-updated", handleRefresh);
    return () => window.removeEventListener("service-updated", handleRefresh);
  });

  return (
    <section class="space-y-2">
      <div class="mockup-code w-full" aria-label="service status">
        <Errored fallback={<ErrorContent />}>
          <Loading fallback={<Spinner />}>
            <pre class="px-2 whitespace-pre-wrap">{serviceStatus()}</pre>
          </Loading>
        </Errored>
      </div>

      <button class="btn btn-primary" onClick={handleRefresh}>
        Refresh status
      </button>
    </section>
  );
}
