import { AlertDialog, Button, Tooltip, useOverlayState } from "@heroui/react";
import { Trash } from "lucide-react";

type TemplateDeleteModalProps = {
  onConfirm: () => void;
};

export function TemplateDeleteModal(props: TemplateDeleteModalProps) {
  const state = useOverlayState();

  const handleConfirm = () => {
    props.onConfirm();
    state.close();
  };

  return (
    <>
      <Tooltip>
        <Button
          isIconOnly
          aria-label="Delete template"
          variant="ghost"
          onPress={state.open}
        >
          <Trash />
        </Button>
        <Tooltip.Content>Delete template</Tooltip.Content>
      </Tooltip>

      <AlertDialog.Backdrop
        isOpen={state.isOpen}
        onOpenChange={state.setOpen}
        isDismissable
        isKeyboardDismissDisabled={false}
      >
        <AlertDialog.Container>
          <AlertDialog.Dialog>
            <AlertDialog.Header>
              <AlertDialog.Heading>Delete template?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                The deletion will not take effect until you save your changes.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button variant="danger" onPress={handleConfirm}>
                Confirm
              </Button>
              <Button slot="close" variant="secondary">
                Close
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
