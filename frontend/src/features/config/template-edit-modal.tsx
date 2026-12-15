import { Button, Tooltip, useOverlayState } from "@heroui/react";
import type { TemplateItemDto } from "@/lib/bindings";
import { Pencil } from "lucide-react";
import { TemplateFormModal } from "./template-form-modal";

type TemplateEditModalProps = {
  template: TemplateItemDto;
  otherKeys: string[];
  onSubmit: (template: TemplateItemDto) => void;
};

export function TemplateEditModal(props: TemplateEditModalProps) {
  const state = useOverlayState();

  return (
    <>
      <Tooltip>
        <Button
          isIconOnly
          aria-label="Edit template"
          variant="ghost"
          onPress={state.open}
        >
          <Pencil />
        </Button>
        <Tooltip.Content>Edit template</Tooltip.Content>
      </Tooltip>

      <TemplateFormModal
        state={state}
        heading="Edit template"
        submitLabel="Save changes"
        defaultValues={props.template}
        otherKeys={props.otherKeys}
        onSubmit={props.onSubmit}
      />
    </>
  );
}
