import { AlertDialog, Button, Spinner, toast } from "@heroui/react";
import { commands } from "@/lib/bindings";
import { notifyError } from "@/lib/errors";
import { unwrap } from "@/lib/utils";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useTransition } from "react";

export function CleanApp() {
  const router = useRouter();
  const navigate = useNavigate();
  const [isPending, startTransition] = useTransition();

  const handleClean = () =>
    startTransition(async () => {
      try {
        await unwrap(commands.cleanApp());
        toast.success("The app has been cleaned up");
        router.options.context.initStatus.clear();
        await router.invalidate();
        await navigate({ to: "/" });
      } catch (error) {
        notifyError(error, "An error occurred while cleaning up the app");
      }
    });

  return (
    <AlertDialog>
      <Button variant="danger">Clean app</Button>
      <AlertDialog.Backdrop isDismissable isKeyboardDismissDisabled={false}>
        <AlertDialog.Container>
          <AlertDialog.Dialog>
            <AlertDialog.Header>
              <AlertDialog.Heading>Clean app?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will remove the service, the binaries, and other
                configuration files
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button
                variant="danger"
                isPending={isPending}
                onPress={handleClean}
              >
                {({ isPending }) =>
                  isPending ? <Spinner color="current" size="sm" /> : "Clean"
                }
              </Button>
              <Button slot="close" variant="secondary">
                Close
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
