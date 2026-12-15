import { Button, Surface } from "@heroui/react";
import { useRouter } from "@tanstack/react-router";

interface ServiceStatusProps {
  status: string;
}

export function ServiceStatus(props: ServiceStatusProps) {
  const router = useRouter();

  return (
    <section className="flex flex-col items-start gap-2">
      <Surface className="w-full" aria-label="service status">
        <pre className="px-2 font-mono whitespace-pre-wrap">{props.status}</pre>
      </Surface>

      <Button variant="primary" onPress={() => router.invalidate()}>
        Refresh status
      </Button>
    </section>
  );
}
