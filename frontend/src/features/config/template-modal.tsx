import { Button, useOverlayState } from "@heroui/react";
import type { TemplateItemDto } from "@/lib/bindings";
import { EMPTY_TEMPLATE, TemplateFormModal } from "./template-form-modal";

type TemplateModalProps = {
  otherKeys: string[];
  onSubmit: (template: TemplateItemDto) => void;
};

export function TemplateModal(props: TemplateModalProps) {
  const state = useOverlayState();

  return (
    <>
      <Button variant="secondary" onPress={state.open}>
        Add template
      </Button>

      <TemplateFormModal
        state={state}
        heading="New template"
        submitLabel="Add template"
        defaultValues={EMPTY_TEMPLATE}
        otherKeys={props.otherKeys}
        resetOnSubmit
        onSubmit={props.onSubmit}
      />
    </>
  );
}
