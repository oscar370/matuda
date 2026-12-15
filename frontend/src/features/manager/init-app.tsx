import { Button, Spinner } from "@heroui/react";
import { commands } from "@/lib/bindings";
import { notifyError } from "@/lib/errors";
import { unwrap } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useTransition } from "react";

export function InitApp() {
  const router = useRouter();
  const navigate = useNavigate();
  const setVersions = useAppStore((s) => s.setVersions);
  const [isPending, startTransition] = useTransition();

  const handlePress = () =>
    startTransition(async () => {
      try {
        const versions = await unwrap(commands.initApp());
        setVersions(versions);
        router.options.context.initStatus.clear();
        await router.invalidate();
        await navigate({ to: "/service" });
      } catch (error) {
        notifyError(
          error,
          "An error occurred while trying to initialize the app",
        );
      }
    });

  return (
    <Button variant="primary" isPending={isPending} onPress={handlePress}>
      {({ isPending }) =>
        isPending ? <Spinner color="current" size="sm" /> : "Init app"
      }
    </Button>
  );
}
