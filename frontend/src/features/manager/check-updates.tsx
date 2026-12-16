import { commands } from "@/lib/bindings";
import { AppError, notifyError } from "@/lib/errors";
import { unwrap } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";
import { Button, Chip, Spinner, Surface } from "@heroui/react";
import { useTransition } from "react";

export function CheckUpdates() {
  const daemon = useAppStore((s) => s.daemon);
  const matugen = useAppStore((s) => s.matugen);
  const setVersions = useAppStore((s) => s.setVersions);
  const [isPending, startTransition] = useTransition();

  const handlePress = () =>
    startTransition(async () => {
      try {
        const res = await unwrap(commands.checkUpdates());

        if (
          res.daemon.version.includes("daemon") &&
          res.daemon.version !== daemon
        ) {
          await unwrap(commands.installDaemon(res.daemon.url));
          setVersions({ daemon: res.daemon.version });
        }

        if (res.matugen.version !== matugen) {
          if (!res.matugen.sha256) {
            throw new AppError("Missing Matugen checksum");
          }

          await unwrap(
            commands.installMatugen(res.matugen.url, res.matugen.sha256),
          );
          setVersions({ matugen: res.matugen.version });
        }
      } catch (error) {
        notifyError(
          error,
          "An error occurred while verifying and installing the new versions",
        );
      }
    });

  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="font-bold">Updates</h2>

      <Surface className="w-full rounded-lg">
        <ul className="flex flex-col">
          <li className="flex items-center justify-between gap-4 p-4">
            <span>Daemon version</span>
            <Chip color="accent">{daemon}</Chip>
          </li>
          <li className="flex items-center justify-between gap-4 p-4">
            <span>Matugen version</span>
            <Chip color="accent">{matugen}</Chip>
          </li>
        </ul>
      </Surface>

      <Button variant="secondary" isPending={isPending} onPress={handlePress}>
        {({ isPending }) =>
          isPending ? (
            <Spinner color="current" size="sm" />
          ) : (
            "Check updates and install"
          )
        }
      </Button>
    </section>
  );
}
