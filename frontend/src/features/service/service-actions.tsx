import { Button, ButtonGroup, toast } from "@heroui/react";
import { commands } from "@/lib/bindings";
import { notifyError } from "@/lib/errors";
import { unwrap } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
import { useSyncExternalStore, useTransition } from "react";

const MD_QUERY = "(min-width: 48rem)";

function subscribeToMd(onChange: () => void) {
  const mediaQuery = window.matchMedia(MD_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

// ButtonGroup only takes a fixed orientation, so the `md` breakpoint is
// matched here instead of with Tailwind classes.
function useIsMd() {
  return useSyncExternalStore(
    subscribeToMd,
    () => window.matchMedia(MD_QUERY).matches,
    () => false,
  );
}

export function ServiceActions() {
  const router = useRouter();
  const isMd = useIsMd();
  const [isPending, startTransition] = useTransition();

  const handleOperation = (operation: () => Promise<unknown>) =>
    startTransition(async () => {
      try {
        await operation();
        await router.invalidate();
        toast.success("The action has been completed");
      } catch (error) {
        notifyError(error, "Failed to perform the action");
      }
    });

  return (
    <ButtonGroup
      variant="secondary"
      orientation={isMd ? "horizontal" : "vertical"}
      isDisabled={isPending}
    >
      <Button
        onPress={() => handleOperation(() => unwrap(commands.startService()))}
      >
        Start service
      </Button>
      <Button
        onPress={() => handleOperation(() => unwrap(commands.stopService()))}
      >
        <ButtonGroup.Separator />
        Stop service
      </Button>
      <Button
        onPress={() => handleOperation(() => unwrap(commands.restartService()))}
      >
        <ButtonGroup.Separator />
        Restart service
      </Button>
    </ButtonGroup>
  );
}
