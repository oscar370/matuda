import { useAppForm } from "@/components/form";
import { commands, type ConfigTomlDto } from "@/lib/bindings";
import { notifyError } from "@/lib/errors";
import { unwrap } from "@/lib/utils";
import { Button, Fieldset, Spinner, Surface, toast } from "@heroui/react";
import { useSelector } from "@tanstack/react-form";
import { useRouter } from "@tanstack/react-router";
import {
  COLOR_SCHEMAS,
  GOOD_PREFER_COLORS,
  MODES,
  RESIZE_FILTERS,
} from "./config.data";
import { TemplateDeleteModal } from "./template-delete-modal";
import { TemplateEditModal } from "./template-edit-modal";
import { TemplateModal } from "./template-modal";
import { validateRequired } from "./validators";

type ConfigFormProps = {
  config: ConfigTomlDto;
};

function validateContrast({ value }: { value: number }) {
  if (Number.isNaN(value)) return "This field is required";
  if (value < -1 || value > 1) return "Contrast must be between -1 and 1";
  return undefined;
}

export function ConfigForm(props: ConfigFormProps) {
  const router = useRouter();

  const form = useAppForm({
    defaultValues: props.config,
    onSubmit: async ({ value }) => {
      try {
        await unwrap(commands.saveNewConfig(value));
        await router.invalidate();
        toast.success("The config has been saved");
      } catch (error) {
        notifyError(error, "Failed to save the config");
      }
    },
  });

  const templates = useSelector(form.store, (state) => state.values.templates);
  const templateKeys = templates.map((template) => template.key);

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        void form.handleSubmit();
      }}
    >
      <Fieldset>
        <Fieldset.Group>
          <form.AppField
            name="app.color_schema"
            validators={{ onChange: validateRequired }}
          >
            {(field) => (
              <field.SelectField
                label="Color schema"
                options={COLOR_SCHEMAS}
                isRequired
              />
            )}
          </form.AppField>

          <form.AppField
            name="app.contrast"
            validators={{ onChange: validateContrast }}
          >
            {(field) => (
              <field.NumberField
                label="Contrast"
                step={0.1}
                minValue={-1}
                maxValue={1}
                isRequired
              />
            )}
          </form.AppField>

          <form.AppField
            name="app.mode"
            validators={{ onChange: validateRequired }}
          >
            {(field) => (
              <field.SelectField label="Mode" options={MODES} isRequired />
            )}
          </form.AppField>

          <form.AppField
            name="app.resize_filter"
            validators={{ onChange: validateRequired }}
          >
            {(field) => (
              <field.SelectField
                label="Resize filter"
                options={RESIZE_FILTERS}
                isRequired
              />
            )}
          </form.AppField>

          <form.AppField
            name="app.fallback_color"
            validators={{ onChange: validateRequired }}
          >
            {(field) => <field.ColorField label="Fallback color" isRequired />}
          </form.AppField>

          <form.AppField
            name="app.prefer"
            validators={{ onChange: validateRequired }}
          >
            {(field) => (
              <field.SelectField
                label="“Good” preferred color"
                options={GOOD_PREFER_COLORS}
                isRequired
              />
            )}
          </form.AppField>
        </Fieldset.Group>
      </Fieldset>

      <Fieldset>
        <Fieldset.Legend>Templates</Fieldset.Legend>

        <Surface className="w-full rounded-lg">
          <form.Field name="templates" mode="array">
            {(field) => (
              <ul className="flex flex-col">
                {field.state.value.map((template, index) => (
                  <li
                    key={`${index}-${template.key}`}
                    className="flex items-center justify-between gap-2 p-2"
                  >
                    <span>{template.key}</span>
                    <div className="flex">
                      <TemplateEditModal
                        template={template}
                        otherKeys={templateKeys.filter((_, i) => i !== index)}
                        onSubmit={(item) => field.replaceValue(index, item)}
                      />
                      <TemplateDeleteModal
                        onConfirm={() => field.removeValue(index)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </form.Field>
        </Surface>
      </Fieldset>

      <div className="flex gap-2">
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isSubmitting) => (
            <Button type="submit" variant="primary" isPending={isSubmitting}>
              {({ isPending }) =>
                isPending ? <Spinner color="current" size="sm" /> : "Save"
              }
            </Button>
          )}
        </form.Subscribe>

        <TemplateModal
          otherKeys={templateKeys}
          onSubmit={(item) => form.pushFieldValue("templates", item)}
        />
      </div>
    </form>
  );
}
