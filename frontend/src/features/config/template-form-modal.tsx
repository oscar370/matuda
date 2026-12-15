import {
  Button,
  Fieldset,
  Modal,
  type UseOverlayStateReturn,
} from "@heroui/react";
import { useAppForm } from "@/components/form";
import type { TemplateItemDto } from "@/lib/bindings";
import { validateRequired } from "./validators";

export const EMPTY_TEMPLATE: TemplateItemDto = {
  key: "",
  input_path: "",
  output_path: null,
  pre_hook: "",
  post_hook: "",
};

type TemplateFormModalProps = {
  state: UseOverlayStateReturn;
  heading: string;
  submitLabel: string;
  defaultValues: TemplateItemDto;
  otherKeys: string[];
  resetOnSubmit?: boolean;
  onSubmit: (template: TemplateItemDto) => void;
};

export function TemplateFormModal(props: TemplateFormModalProps) {
  const form = useAppForm({
    defaultValues: props.defaultValues,
    onSubmit: ({ value, formApi }) => {
      props.onSubmit({ ...value, output_path: value.output_path || null });
      if (props.resetOnSubmit) formApi.reset();
      props.state.close();
    },
  });

  const validateKey = ({ value }: { value: string }) => {
    if (!value) return "This field is required";
    if (props.otherKeys.includes(value)) {
      return "A template with this name already exists";
    }
    return undefined;
  };

  return (
    <Modal.Backdrop
      isOpen={props.state.isOpen}
      onOpenChange={props.state.setOpen}
    >
      <Modal.Container>
        <Modal.Dialog>
          <Modal.Header>
            <Modal.Heading>{props.heading}</Modal.Heading>
          </Modal.Header>

          {/* The modal is portaled, but React events still bubble to the
              config form that renders it. */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              void form.handleSubmit();
            }}
          >
            <Modal.Body>
              <Fieldset>
                <Fieldset.Group>
                  <form.AppField
                    name="key"
                    validators={{ onChange: validateKey }}
                  >
                    {(field) => <field.TextField label="Name" isRequired />}
                  </form.AppField>
                  <form.AppField
                    name="input_path"
                    validators={{ onChange: validateRequired }}
                  >
                    {(field) => (
                      <field.TextField label="Input path" isRequired />
                    )}
                  </form.AppField>
                  <form.AppField name="output_path">
                    {(field) => <field.TextField label="Output path" />}
                  </form.AppField>
                  <form.AppField name="pre_hook">
                    {(field) => <field.TextField label="Pre hook" />}
                  </form.AppField>
                  <form.AppField name="post_hook">
                    {(field) => <field.TextField label="Post hook" />}
                  </form.AppField>
                </Fieldset.Group>
              </Fieldset>
            </Modal.Body>

            <Modal.Footer>
              <Button type="submit" variant="primary">
                {props.submitLabel}
              </Button>
              <Button slot="close" variant="secondary">
                Close
              </Button>
            </Modal.Footer>
          </form>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
