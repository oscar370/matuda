import { ErrorContent } from "@/components/error-content";
import { revalidate } from "@solidjs/router";
import { createMemo, Errored, onSettled, refresh } from "solid-js";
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

  // No local Loading: a fresh boundary would show its fallback on every
  // navigation. The pending read goes up to AppLayout's Loading, which only
  // shows on a cold start and otherwise keeps the previous page until the data
  // arrives.
  return (
    <section class="space-y-2">
      <div class="mockup-code w-full" aria-label="service status">
        <Errored fallback={<ErrorContent />}>
          <pre class="px-2 whitespace-pre-wrap">{serviceStatus()}</pre>
        </Errored>
      </div>

      <button class="btn btn-primary" onClick={handleRefresh}>
        Refresh status
      </button>
    </section>
  );
}
