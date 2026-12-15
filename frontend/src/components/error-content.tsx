import { Button, Spinner } from "@heroui/react";
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, useTransition } from "react";

export function ErrorContent(props: ErrorComponentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    console.error(props.error);
  }, [props.error]);

  const handleRetry = () =>
    startTransition(async () => {
      await router.invalidate();
    });

  return (
    <div className="flex flex-col items-center gap-2">
      <span>An unexpected error occurred</span>
      <Button variant="secondary" isPending={isPending} onPress={handleRetry}>
        {({ isPending }) =>
          isPending ? <Spinner color="current" size="sm" /> : "Retry"
        }
      </Button>
    </div>
  );
}
